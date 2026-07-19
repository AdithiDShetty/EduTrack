import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Rating,
  Grid,
  Avatar,
  Divider,
  Chip,
  Paper,
  Stack
} from "@mui/material";
import { MessageSquare, Filter } from "lucide-react"; // Optional: Use any icon library

import { getAllFeedback, getCourses } from "../services/adminApi";

export default function Feedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("");

  useEffect(() => {
    fetchCourses();
    fetchFeedback();
  }, []);

  useEffect(() => {
    fetchFeedback();
  }, [selectedCourse]);

  const fetchCourses = async () => {
    const res = await getCourses();
    setCourses(res.data);
  };

  const fetchFeedback = async () => {
    const res = await getAllFeedback(selectedCourse);
    setFeedbacks(res.data);
  };

 return (
    <Box sx={{ p: { xs: 2, md: 6 }, backgroundColor: "#f8f9fa", minHeight: "100vh" }}>
      {/* Header Section */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4} flexWrap="wrap" gap={2}>
        <Box>
          <Typography
            sx={{
              fontWeight: 700,
              fontSize: { xs: 28, md: 40 }, // Responsive font size
              fontFamily: "serif",
              letterSpacing: "0.5px",
            }}
          >
            User Feedback
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage and review student responses for your courses.
          </Typography>
        </Box>
        
        <Chip 
          icon={<MessageSquare size={16} />} 
          label={`${feedbacks.length} Total Reviews`} 
          color="primary" 
          variant="outlined" 
          sx={{ fontWeight: 600, px: 1 }}
        />
      </Stack>

      {/* Filter Section */}
      <Paper elevation={0} sx={{ p: 3, mb: 4, borderRadius: 3, border: "1px solid #e0e0e0" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Filter size={20} color="#666" />
          <FormControl sx={{ minWidth: { xs: "100%", sm: 300 } }} size="small">
            <InputLabel>Filter by Course</InputLabel>
            <Select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              label="Filter by Course"
              sx={{ borderRadius: 2 }}
            >
              <MenuItem value="">All Courses</MenuItem>
              {courses.map((c) => (
                <MenuItem key={c._id} value={c._id}>
                  {c.title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Feedback List Grid */}
{/* Feedback List Grid */}
      {feedbacks.length === 0 ? (
        <Box textAlign="center" py={10}>
          <Typography variant="h6" color="text.secondary">No feedback found for this selection.</Typography>
        </Box>
      ) : (
        <Grid container spacing={3} alignItems="stretch"> {/* alignItems stretch ensures equal height per row */}
          {feedbacks.map((fb) => (
            <Grid item xs={12} md={6} key={fb._id} sx={{ display: 'flex' }}> 
              <Card 
                sx={{ 
                  p: 3, 
                  width: 520, 
                  display: "flex",
                  flexDirection: "column",
                  height: "100%", // Forces 100% height of the grid cell
                  borderRadius: 4, 
                  boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)"
                  }
                }}
              >
                {/* User Info & Rating Header */}
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar sx={{ bgcolor: "primary.light", fontWeight: 700, mr: 2 }}>
                      {fb.user?.name?.charAt(0) || "U"}
                    </Avatar>
                    <Box>
                      <Typography fontWeight={700} variant="subtitle1">
                        {fb.user?.name || "Anonymous User"}
                      </Typography>
                      {/* Course Title - Wraps automatically because no 'nowrap' is set */}
                      <Typography 
                        variant="caption" 
                        color="primary.main" 
                        sx={{ 
                          fontWeight: 600,
                          display: "block",
                          lineHeight: 1.3,
                          mt: 0.2
                        }}
                      >
                        {fb.course?.title}
                      </Typography>
                    </Box>
                  </Box>
                  <Rating value={fb.rating} readOnly size="small" precision={0.5} />
                </Box>

                <Divider sx={{ mb: 2 }} />

                {/* Comment Area */}
                <Box sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="body2"
                    sx={{ fontStyle: "italic", lineHeight: 1.6 }}
                  >
                    "{fb.comment}"
                  </Typography>
                </Box>

                {/* Date at the bottom */}
               <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mt: 1.5, display: "block" }}
                >
                  {new Date(fb.createdAt).toLocaleDateString("en-CA")}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}