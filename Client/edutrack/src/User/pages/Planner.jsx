import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  MenuItem,
  Select,
  IconButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  getPlanner,
  removeFromPlanner,
  updatePlannerStatus,
  getPurchasedCourses,
} from "../services/userApi";

export default function Planner() {
  const [items, setItems] = useState([]);
  const [purchasedIds, setPurchasedIds] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlanner();
    fetchPurchased();
  }, []);

  const fetchPlanner = async () => {
    const res = await getPlanner();
    setItems(res.data);
  };

  const fetchPurchased = async () => {
    const res = await getPurchasedCourses();
    const ids = res.data.map((id) => String(id));
    setPurchasedIds(ids);
  };

  const handleDelete = async (courseId) => {
    try {
      await removeFromPlanner(courseId);
      setItems((prev) => prev.filter((item) => item.course._id !== courseId));
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (courseId, value) => {
    try {
      await updatePlannerStatus(courseId, value);
      setItems((prev) =>
        prev.map((item) =>
          item.course._id === courseId ? { ...item, status: value } : item
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "In Progress":
        return { bg: "#fff4e5", color: "#ff9800", label: "ongoing" };
      case "Completed":
        return { bg: "#e6f4ea", color: "#2e7d32", label: "completed" };
      default:
        return { bg: "#e3f2fd", color: "#1976d2", label: "not started" };
    }
  };

  const formatDuration = (d) => {
    const num = Number(d);
    if (!num) return "";
    if (num < 1) return `${Math.round(num * 60)}m`;
    if (num % 1 !== 0) {
      const h = Math.floor(num);
      const m = Math.round((num - h) * 60);
      return `${h}h ${m}m`;
    }
    return `${num}h`;
  };

  if (items.length === 0) {
    return (
      <Box sx={{ textAlign: "center", mt: 10 }}>
        <Typography variant="h5">No courses in your planner</Typography>
        <Typography color="text.secondary">Add courses to start planning</Typography>
      </Box>
    );
  }

  return (
    <Box p={4}>
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: 40,
          fontFamily: "serif",
          letterSpacing: "0.5px",
        }}
      >
        Study Planner
      </Typography>
      <p style={{ color: "#64748b", fontSize: "16px", margin: "8px 0 40px 0" }}>
        Organize and track your learning schedule.
      </p>

      {items.map((item) => {
        const course = item.course;
        const statusStyle = getStatusStyle(item.status);
        const isPurchased = purchasedIds.includes(String(course._id));

        return (
          <Paper
            key={item._id}
            sx={{
              p: 2,
              mb: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderRadius: 3,
              "&:hover": { background: "#f9f9f9" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: 2,
                  overflow: "hidden",
                  background: "#e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600,
                }}
              >
                {course.image ? (
                  <img
                    src={
  course.image?.startsWith("http")
    ? course.image
    : `${import.meta.env.VITE_API_URL}/uploads/${course.image}`
}
                    alt=""
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  course.title?.charAt(0)
                )}
              </Box>

              <Box>
                {/* 🔹 Navigation moved to Title only */}
                <Typography
                  fontWeight={600}
                  onClick={() => navigate(`/courses/${course._id}`)}
                  sx={{
                    cursor: "pointer",
                    "&:hover": {
                      color: "#1976d2",
                      textDecoration: "underline",
                    },
                  }}
                >
                  {course.title}
                </Typography>
                <Typography fontSize={12} color="text.secondary">
                  {course.platform} • {formatDuration(course.duration)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                sx={{
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 5,
                  fontSize: 12,
                  fontWeight: 500,
                  background: statusStyle.bg,
                  color: statusStyle.color,
                  textTransform: "lowercase",
                }}
              >
                {statusStyle.label}
              </Box>
              <Select
                size="small"
                value={item.status}
                onChange={(e) => handleStatusChange(course._id, e.target.value)}
                sx={{ borderRadius: 2 }}
              >
                <MenuItem value="Not Started">Not Started</MenuItem>
                <MenuItem value="In Progress">Ongoing</MenuItem>
                <MenuItem value="Completed">Completed</MenuItem>
              </Select>
              <IconButton
                color="error"
                disabled={isPurchased}
                onClick={() => handleDelete(course._id)}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          </Paper>
        );
      })}
    </Box>
  );
}