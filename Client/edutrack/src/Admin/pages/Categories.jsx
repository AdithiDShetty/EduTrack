import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Chip,
  IconButton,
  Dialog,
  TextField,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";

import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../services/adminApi";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [name, setName] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const res = await getCategories();
    setCategories(res.data);
  };

  const handleOpen = (cat = null) => {
    if (cat) {
      setEditId(cat._id);
      setName(cat.name);
    } else {
      setEditId(null);
      setName("");
    }
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleSubmit = async () => {
    if (!name.trim()) return;

    if (editId) {
      await updateCategory(editId, { name });
    } else {
      await createCategory({ name });
    }

    handleClose();
    fetchCategories();
  };

  const handleDelete = async (id) => {
    await deleteCategory(id);
    fetchCategories();
  };

  return (
    <Box sx={{ p: 4, background: "#f8fafc", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: 40,
              fontFamily: "serif",
              color: "#111827",
            }}
          >
            Categories
          </Typography>

          <Typography sx={{ color: "#6b7280", fontSize: "14px" }}>
            Organize courses into discoverable categories.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
          sx={{
            textTransform: "none",
            borderRadius: 2,
            px: 3,
            fontWeight: 500,
          }}
        >
          Add Category
        </Button>
      </Box>

      {/* GRID */}
      <Grid container spacing={3}>
        {categories.map((cat) => (
          <Grid xs={12} sm={6} md={4} key={cat._id}>
            <Card
              sx={{
                borderRadius: 3,
                p: 2,
                position: "relative",
                border: "1px solid #e5e7eb",
                transition: "0.25s",
                "&:hover": {
                  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
                },
                "&:hover .actions": {
                  opacity: 1,
                },
              }}
            >
              {/* ACTIONS */}
              <Box
                className="actions"
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  opacity: 0,
                  transition: "0.25s",
                }}
              >
                <IconButton size="small" onClick={() => handleOpen(cat)}>
                  <EditIcon fontSize="small" />
                </IconButton>

                <IconButton
                  size="small"
                  color="error"
                  onClick={() => handleDelete(cat._id)}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Box>

              <CardContent sx={{ p: 0 }}>
                <Typography sx={{ fontWeight: 600, fontSize: 18 }}>
                  {cat.name}
                </Typography>

                <Typography sx={{ fontSize: 13, color: "#6b7280", mb: 2 }}>
                  {cat.coursesCount} courses • created{" "}
                  {new Date(cat.createdAt).toLocaleDateString()}
                </Typography>

                <Chip
                  label={`/${cat.name}`}
                  size="small"
                  sx={{
                    background: "#e0f2fe",
                    color: "#0284c7",
                  }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* MODAL */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              borderRadius: 3,
              boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
              p: 3,
              backgroundColor: "#f9fafb",
            },
          },
        }}
      >
        {/* HEADER */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
            {editId ? "Edit category" : "New category"}
          </Typography>

          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        {/* INPUT */}
        <Box sx={{ mb: 3 }}>
          <Typography sx={{ fontSize: 14, mb: 1 }}>
            Name
          </Typography>

          <TextField
            fullWidth
            placeholder="e.g. Cloud Computing"
            value={name}
            onChange={(e) => setName(e.target.value)}
            variant="outlined"
            autoFocus
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 3,
                height: 52,
                backgroundColor: "#ffffff",

                "& fieldset": {
                  borderColor: "#d1d5db",
                },

                "&:hover fieldset": {
                  borderColor: "#3b82f6",
                },

                "&.Mui-focused": {
                  boxShadow: "0 0 0 3px rgba(37,99,235,0.2)",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "#2563eb",
                  borderWidth: "2px",
                },
              },
            }}
          />
        </Box>

        {/* ACTIONS */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 2,
          }}
        >
          <Button
            onClick={handleClose}
            sx={{
              textTransform: "none",
              borderRadius: 2,
              px: 2,
              backgroundColor: "#f3f4f6",
              color: "#111827",
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleSubmit}
            sx={{
              textTransform: "none",
              borderRadius: 2,
              px: 2.5,
            }}
          >
            {editId ? "Save changes" : "Create"}
          </Button>
        </Box>
      </Dialog>
    </Box>
  );
}