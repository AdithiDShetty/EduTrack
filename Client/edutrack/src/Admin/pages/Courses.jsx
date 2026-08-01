import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  IconButton,
  Dialog,
  TextField,
  MenuItem,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";

import {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  getCategories,
  getCourseTypes,
} from "../services/adminApi";

const platformOptions = ["YouTube", "Udemy", "Coursera", "LinkedIn Learning","Edutrack", "Other"];
const durationUnits = ["Minutes", "Hours", "Months", "Years"]; // 👈 ADD THIS

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [types, setTypes] = useState([]);

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [preview, setPreview] = useState(null);

  const [form, setForm] = useState({
    title: "",
    platform: "",
    customPlatform: "",   // 👈 NEW
    instructor: "",       // 👈 NEW
    durationValue: "", 
    durationUnit: "Hours",
    category: "",
    type: "",
    price: "",
    description: "",
    link: "",
    image: null,
  });

  useEffect(() => {
    fetchCourses();
    fetchCategories();
    fetchTypes();
  }, []);

  const fetchCourses = async () => {
    const res = await getCourses();
    setCourses(res.data);
  };

  const fetchCategories = async () => {
    const res = await getCategories();
    setCategories(res.data);
  };

  const fetchTypes = async () => {
    const res = await getCourseTypes();
    setTypes(res.data);
  };

  const handleOpen = (course = null) => {
    if (course) {
      setEditId(course._id);
      
      // 👈 ADD THIS LOGIC TO SPLIT EXISTING DATA
      let dValue = "";
      let dUnit = "Hours";
      if (course.duration) {
        const parts = String(course.duration).trim().split(" ");
        if (parts.length === 2 && durationUnits.includes(parts[1])) {
          dValue = parts[0];
          dUnit = parts[1];
        } else {
          dValue = course.duration; // Fallback for old data
        }
      }

      setForm({
        ...course,
        category: course.category?._id || "",
        image: null,
        durationValue: dValue,       // 👈 ADD THIS
        durationUnit: dUnit,         // 👈 ADD THIS
      });

      setPreview(
        course.image
          ? `http://localhost:5000/uploads/${course.image}`
          : null
      );
    } else {
      setEditId(null);
      setForm({
        title: "",
        platform: "",
        customPlatform: "",   // 👈 NEW
        instructor: "",
        durationValue: "",
        durationUnit: "Hours",
        category: "",
        type: "",
        price: "",
        description: "",
        link: "",
        image: null,
      });
      setPreview(null);
    }

    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      const file = files[0];
      setForm({ ...form, image: file });
      setPreview(URL.createObjectURL(file));
    } else if (name === "type") {
      setForm({
        ...form,
        type: value,
        price: value === "Free" ? "" : form.price,
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async () => {
    const data = new FormData();

    const finalPlatform =
      form.platform === "Other" ? form.customPlatform : form.platform;

    const finalDuration = form.durationValue ? `${form.durationValue} ${form.durationUnit}` : "";

    const payload = {
      title: form.title,
      platform: finalPlatform,
      instructor: form.instructor,
      duration: finalDuration,
      category: form.category,
      type: form.type,
      price: form.price,
      description: form.description,
      link: form.link,
    };

    Object.keys(payload).forEach((key) => {
      if (payload[key]) {
        data.append(key, payload[key]);
      }
    });

    if (form.image) {
      data.append("image", form.image);
    }

    if (editId) {
      await updateCourse(editId, data);
    } else {
      await createCourse(data);
    }

    handleClose();
    fetchCourses();
  };

 const formatDuration = (duration) => {
    if (!duration) return ""; // Check if duration is null/empty first

    const str = String(duration).trim();
    
    // 1. Handle the new "6 Months" format first
    if (str.includes(" ")) {
      const [val, unit] = str.split(" ");
      if (unit === "Minutes") return `${val}m`;
      if (unit === "Hours") return `${val}h`;
      if (unit === "Months") return `${val} mo`;
      if (unit === "Years") return `${val} yr`;
      return str;
    }

    // 2. Handle the old numeric format
    const num = Number(duration);
    if (isNaN(num)) return ""; // Failsafe if it's text but has no space

    // if less than 1 hour → show minutes
    if (num < 1) {
      return `${Math.round(num * 60)}m`;
    }

    // if decimal hours → convert to h + m
    if (num % 1 !== 0) {
      const hours = Math.floor(num);
      const minutes = Math.round((num - hours) * 60);
      return `${hours}h ${minutes}m`;
    }

    return `${num}h`;
  };

  const handleDelete = async (id) => {
    await deleteCourse(id);
    fetchCourses();
  };

  return (
    <Box sx={{ p: 4, background: "#f8fafc", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 4 }}>
        <Typography
          sx={{
            fontWeight: 700,
            fontSize: 40,
            fontFamily: "serif",
            letterSpacing: "0.5px",
          }}
        >
          Courses
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
        >
          Add Course
        </Button>
      </Box>

      {/* GRID */}
      <Grid container spacing={3}>
        {courses.map((course) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={course._id}
            sx={{ display: "flex", justifyContent: "center" }} // ✅ IMPORTANT
          >
            <Card
              sx={{
                width: 360,
                height: "100%", // ✅ FIXED HEIGHT (main fix)
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderRadius: 4,
                boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              {/* IMAGE */}
              {course.image ? (
                <img
                  src={`http://localhost:5000/uploads/${course.image}`}
                  alt=""
                  style={{
                    width: "100%",
                    height: 140, // ✅ FIXED
                    objectFit: "cover",
                  }}
                />
              ) : (
                <Box
                  sx={{
                    height: 140,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 40,
                    color: "#cbd5e1",
                    background: "#f1f5f9",
                  }}
                >
                  {course.title?.charAt(0)}
                </Box>
              )}

              <CardContent
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  flexGrow: 1,
                  gap: 0.5,
                }}
              >
                {/* CATEGORY + PRICE */}
                <Box sx={{ display: "flex", gap: 1 }}>
                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.3,
                      fontSize: 11,
                      borderRadius: 2,
                      background: "#e0f2fe",
                      color: "#0284c7",
                    }}
                  >
                    {course.category?.name || "Category"}
                  </Box>

                  <Box
                    sx={{
                      px: 1.5,
                      py: 0.3,
                      fontSize: 11,
                      borderRadius: 2,
                      background:
                        course.type === "Free" ? "#dcfce7" : "#fee2e2",
                      color:
                        course.type === "Free" ? "#16a34a" : "#dc2626",
                    }}
                  >
                    {course.type === "Free"
                      ? "Free"
                      : `₹${course.price}`}
                  </Box>
                </Box>

                {/* TITLE */}
                <Typography
                  sx={{
                    fontWeight: 600,
                    fontSize: 15,
                    whiteSpace: "normal",
                    wordBreak: "break-word",
                  }}
                >
                  {course.title}
                </Typography>

                {/* ✅ FIXED DESCRIPTION (KEY) */}
                <Typography
                  sx={{
                    fontSize: 12,
                    color: "#64748b",
                    height: 18, // ✅ FIXED HEIGHT → SAME SIZE
                    overflow: "hidden",
                  }}
                >
                  {course.description?.length > 45
                    ? course.description.substring(0, 45) + "..."
                    : course.description}
                </Typography>

                {/* PLATFORM */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: 11,
                    color: "#94a3b8",
                  }}
                >
                  <span style={{ fontWeight: 500 }}>
                    {course.platform}
                    {course.instructor && ` • ${course.instructor}`}
                  </span>

                  <span style={{ fontWeight: 500, opacity: 0.8 }}>
                    {formatDuration(course.duration)}
                  </span>
                </Box>

                {/* BUTTON + ACTIONS */}
                <Box sx={{ mt: "auto" }}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{
                      mt: 1,
                      borderRadius: 2,
                      textTransform: "none",
                      fontSize: 12,
                    }}
                    onClick={() => window.open(course.link, "_blank")}
                  >
                    Take me to course
                  </Button>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "flex-end",
                      mt: 0.5,
                    }}
                  >
                    <IconButton onClick={() => handleOpen(course)}>
                      <EditIcon fontSize="small" />
                    </IconButton>

                    <IconButton
                      color="error"
                      onClick={() => handleDelete(course._id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* MODAL */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <Box sx={{ p: 3 }}>
          
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Typography>
              {editId ? "Edit Course" : "New Course"}
            </Typography>

            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </Box>

          <TextField fullWidth required label="Title" name="title" value={form.title} onChange={handleChange} sx={{ mb: 2 }} />

          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <TextField
              select
              fullWidth
              required
              label="Platform"
              name="platform"
              value={form.platform}
              onChange={handleChange}
              sx={{ flex: 1 }}
            >
              {platformOptions.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </TextField>

            <Box sx={{ display: "flex", gap: 1, flex: 1 }}>
              <TextField
                fullWidth
                required
                type="number"
                label="Duration"
                name="durationValue"
                value={form.durationValue}
                onChange={handleChange}
                sx={{ flex: 1 }}
              />
              <TextField
                select
                fullWidth
                required
                label="Unit"
                name="durationUnit"
                value={form.durationUnit}
                onChange={handleChange}
                sx={{ flex: 1 }}
              >
                {durationUnits.map((u) => (
                  <MenuItem key={u} value={u}>
                    {u}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          </Box>
          
          {form.platform === "Other" && (
            <TextField
              fullWidth
              required
              label="Enter Platform"
              name="customPlatform"
              value={form.customPlatform}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
          )}
          <TextField
            fullWidth
            required
            label="Instructor / Channel"
            name="instructor"
            value={form.instructor}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />

          <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
            <TextField select fullWidth required label="Category" name="category" value={form.category} onChange={handleChange}>
              {categories.map((cat) => (
                <MenuItem key={cat._id} value={cat._id}>{cat.name}</MenuItem>
              ))}
            </TextField>

            <TextField select fullWidth label="Type" name="type" value={form.type} onChange={handleChange}>
              {types.map((t) => (
                <MenuItem key={t} value={t}>{t}</MenuItem>
              ))}
            </TextField>
          </Box>

          {/* ✅ SHOW PRICE ONLY IF PAID */}
          {form.type === "Paid" && (
            <TextField
              fullWidth
              label="Price (₹)"
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              sx={{ mb: 2 }}
            />
          )}

          <TextField fullWidth label="Description" name="description" multiline rows={3} value={form.description} onChange={handleChange} sx={{ mb: 2 }} />

          <TextField fullWidth label="Course Link" name="link" value={form.link} onChange={handleChange} sx={{ mb: 2 }} />

          <Button variant="outlined" component="label">
            Choose Image
            <input hidden type="file" name="image" onChange={handleChange} />
          </Button>

          {preview && (
            <Box sx={{ mt: 2 }}>
              <img src={preview} alt="" style={{ width: "100%", maxHeight: 180, objectFit: "cover", borderRadius: 10 }} />
            </Box>
          )}

          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3, gap: 2 }}>
            <Button onClick={handleClose}>Cancel</Button>
            <Button variant="contained" onClick={handleSubmit}>
              {editId ? "Save" : "Create"}
            </Button>
          </Box>
        </Box>
      </Dialog>
    </Box>
  );
}