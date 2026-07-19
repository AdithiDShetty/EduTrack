import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  TextField,
  Rating,
  Card,
  CardContent,
  Snackbar,
  Alert,
  Divider,
  Avatar,
  Stack,
  Chip,
  Paper,
  IconButton,
  Container,
  Fade,
} from "@mui/material";

import {
  AccessTime as TimeIcon,
  Person as PersonIcon,
  CurrencyRupee as RupeeIcon,
  Star as StarIcon,
  Delete as DeleteIcon,
  Launch as LaunchIcon,
  RateReview as ReviewIcon,
} from "@mui/icons-material";

import {
  getCourseById,
  getFeedbacks,
  addFeedback,
  deleteFeedback,
} from "../services/userApi";

export default function CourseDetails() {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  const [course, setCourse] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState(null);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [courseRes, feedbackRes] = await Promise.all([
        getCourseById(id),
        getFeedbacks(id),
      ]);
      setCourse(courseRes.data);
      setFeedbacks(feedbackRes.data);
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (feedbackId) => {
    try {
      await deleteFeedback(feedbackId);
      setSnackbar({ type: "success", msg: "Review deleted" });
      fetchData();
    } catch (err) {
      setSnackbar({
        type: "error",
        msg: err?.response?.data?.message || "Delete failed",
      });
    }
  };

  const handleSubmit = async () => {
    if (!rating || !comment.trim()) {
      setSnackbar({ type: "error", msg: "Please fill all fields" });
      return;
    }

    try {
      await addFeedback({ course: id, rating, comment });
      setRating(0);
      setComment("");
      setSnackbar({ type: "success", msg: "Feedback submitted!" });
      fetchData();
    } catch (err) {
      setSnackbar({
        type: "error",
        msg: err?.response?.data?.message || "Error submitting feedback",
      });
    }
  };

  const formatDuration = (duration) => {
    const num = Number(duration);
    if (!num) return "N/A";
    if (num < 1) return `${Math.round(num * 60)}m`;
    if (num % 1 !== 0) {
      const h = Math.floor(num);
      const m = Math.round((num - h) * 60);
      return `${h}h ${m}m`;
    }
    return `${num}h`;
  };

  if (loading)
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <Typography variant="h6" color="text.secondary">
          Loading Course...
        </Typography>
      </Box>
    );

  if (!course)
    return (
      <Typography sx={{ p: 4, textAlign: "center" }}>
        Course not found
      </Typography>
    );

  const averageRating =
    feedbacks.length > 0
      ? (
          feedbacks.reduce((acc, curr) => acc + curr.rating, 0) /
          feedbacks.length
        ).toFixed(1)
      : 0;

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", py: 6, px: 2 }}>
      <Container maxWidth="lg">
        {/* HERO SECTION */}
        <Fade in timeout={800}>
          <Card
            sx={{
              borderRadius: 6,
              overflow: "hidden",
              boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
              border: "1px solid #e2e8f0",
              mb: 6,
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              minHeight: { md: "520px" }, // Keeps a consistent scale on desktop
              bgcolor: "white",
            }}
          >
            {/* IMAGE CONTAINER */}
            <Box
              sx={{
                width: { xs: "100%", md: "50%" },
                position: "relative",
                bgcolor: "#000", // Dark background for the letterbox effect
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {course.image ? (
                <Box
                  component="img"
                  src={`http://localhost:5000/uploads/${course.image}`}
                  alt={course.title}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain", // FIX: Shows full image without cropping text
                    display: "block",
                  }}
                />
              ) : (
                <Box sx={{ fontSize: 80, color: "#94a3b8" }}>{course.title?.charAt(0)}</Box>
              )}

              <Chip
                label={course.type || "Course"}
                color={course.type === "Free" ? "success" : "primary"}
                sx={{
                  position: "absolute",
                  top: 20,
                  left: 20,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  zIndex: 1,
                }}
              />
            </Box>

            {/* CONTENT CONTAINER */}
            <CardContent
              sx={{
                p: { xs: 4, md: 6 },
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: 1.5 }}>
                COURSE OVERVIEW
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  color: "#1e293b",
                  mb: 2,
                  lineHeight: 1.2,
                  fontSize: { xs: '1.75rem', md: '2.25rem' }
                }}
              >
                {course.title}
              </Typography>

              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
                <Rating value={Number(averageRating)} precision={0.1} readOnly size="small" />
                <Typography variant="body2" sx={{ fontWeight: 700, color: "#475569" }}>
                  {averageRating}
                </Typography>
                <Typography variant="body2" sx={{ color: "#64748b" }}>
                  ({feedbacks.length} Students)
                </Typography>
              </Stack>

              <Typography
                variant="body1"
                sx={{
                  color: "#475569",
                  mb: 4,
                  fontSize: "1rem",
                  lineHeight: 1.8,
                  // Limits description height to keep card visually balanced
                  display: '-webkit-box',
                  WebkitLineClamp: 5,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {course.description}
              </Typography>

              <Box sx={{ mt: "auto" }}>
                <Divider sx={{ mb: 3 }} />
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  alignItems={{ xs: "flex-start", sm: "center" }}
                  spacing={3}
                >
                  <Stack direction="row" spacing={3} flexWrap="wrap">
                    <Stack spacing={0.5}>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>INSTRUCTOR</Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <PersonIcon sx={{ fontSize: 18, color: "primary.main" }} />
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{course.instructor || "Expert"}</Typography>
                      </Stack>
                    </Stack>

                    <Stack spacing={0.5}>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>DURATION</Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <TimeIcon sx={{ fontSize: 18, color: "primary.main" }} />
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatDuration(course.duration)}</Typography>
                      </Stack>
                    </Stack>
                  </Stack>

                  <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                    {course.type === "Free" ? (
                      <Typography variant="h5" sx={{ fontWeight: 900, color: "success.main" }}>FREE</Typography>
                    ) : (
                      <Typography variant="h5" sx={{ fontWeight: 900, color: "primary.main", display: 'flex', alignItems: 'center' }}>
                        <RupeeIcon sx={{ fontSize: 24 }} /> {course.price || 0}
                      </Typography>
                    )}
                  </Box>
                </Stack>

                {course.link && (
                  <Button
                    fullWidth
                    variant="contained"
                    href={course.link}
                    target="_blank"
                    endIcon={<LaunchIcon />}
                    sx={{
                      mt: 4,
                      textTransform: "none",
                      borderRadius: 3,
                      fontWeight: 700,
                      py: 1.5,
                      fontSize: "1rem",
                      boxShadow: "0 8px 16px rgba(25,118,210,0.2)",
                    }}
                  >
                    Take Me To Course
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>
        </Fade>

        {/* FEEDBACK SECTION */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
            <ReviewIcon color="primary" />
            <Typography variant="h5" sx={{ fontWeight: 800 }}>Student Reviews</Typography>
        </Stack>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1.5fr" }, gap: 4 }}>
          {/* REVIEW FORM */}
          <Paper elevation={0} sx={{ p: 4, borderRadius: 5, border: "1px solid #e2e8f0", height: "fit-content" }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Rate this course</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Share your experience with the community.</Typography>

            <Rating value={rating} onChange={(e, newVal) => setRating(newVal)} size="large" sx={{ mb: 3 }} />

            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="What did you think of the content?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              sx={{ mb: 3, "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
            />

            <Button fullWidth variant="contained" size="large" onClick={handleSubmit} sx={{ borderRadius: 3, fontWeight: 700, py: 1.5 }}>
              Post Review
            </Button>
          </Paper>

          {/* FEEDBACK LIST */}
          <Box>
            {feedbacks.length === 0 ? (
              <Box sx={{ textAlign: "center", py: 10, bgcolor: "white", borderRadius: 5, border: "1px dashed #cbd5e1" }}>
                <Typography color="text.secondary">No reviews yet. Be the first to share your thoughts!</Typography>
              </Box>
            ) : (
              feedbacks.map((fb) => (
                <Card key={fb._id} elevation={0} sx={{ mb: 3, p: 3, borderRadius: 5, border: "1px solid #e2e8f0" }}>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar sx={{ bgcolor: "primary.light", fontWeight: "bold" }}>
                      {fb.user?.name?.charAt(0) || "A"}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700}>{fb.user?.name || "Student"}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(fb.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ bgcolor: '#fff7ed', px: 1.5, py: 0.5, borderRadius: 2 }}>
                        <StarIcon sx={{ color: "#faaf00", fontSize: 16 }} />
                        <Typography fontWeight={700} color="#9a3412">{fb.rating}</Typography>
                    </Stack>
                    {user && fb.user?._id === user._id && (
                      <IconButton size="small" color="error" onClick={() => handleDelete(fb._id)}>
                        <DeleteIcon sx={{ fontSize: 20 }} />
                      </IconButton>
                    )}
                  </Stack>
                  <Typography sx={{ color: "#334155", lineHeight: 1.6, pl: 6 }}>{fb.comment}</Typography>
                </Card>
              ))
            )}
          </Box>
        </Box>
      </Container>

      {/* SNACKBAR */}
      <Snackbar open={!!snackbar} autoHideDuration={4000} onClose={() => setSnackbar(null)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
        {snackbar && (
          <Alert severity={snackbar.type} variant="filled" sx={{ borderRadius: 2 }}>
            {snackbar.msg}
          </Alert>
        )}
      </Snackbar>
    </Box>
  );
}





//coursedetail

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Button,
  TextField,
  Rating,
  Card,
  CardContent,
  Snackbar,
  Alert,
  Divider,
  Avatar,
  Stack,
  Chip,
  Paper,
  IconButton,
  Container,
  Fade,
} from "@mui/material";

import {
  AccessTime as TimeIcon,
  Person as PersonIcon,
  CurrencyRupee as RupeeIcon,
  Star as StarIcon,
  Delete as DeleteIcon,
  Launch as LaunchIcon,
  RateReview as ReviewIcon,
} from "@mui/icons-material";

import {
  getCourseById,
  getFeedbacks,
  addFeedback,
  deleteFeedback,
} from "../services/userApi";

export default function CourseDetails() {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  const [course, setCourse] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState(null);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [courseRes, feedbackRes] = await Promise.all([
        getCourseById(id),
        getFeedbacks(id),
      ]);
      setCourse(courseRes.data);
      setFeedbacks(feedbackRes.data);
    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (feedbackId) => {
    try {
      await deleteFeedback(feedbackId);
      setSnackbar({ type: "success", msg: "Review deleted" });
      fetchData();
    } catch (err) {
      setSnackbar({
        type: "error",
        msg: err?.response?.data?.message || "Delete failed",
      });
    }
  };

  const handleSubmit = async () => {
    if (!rating || !comment.trim()) {
      setSnackbar({ type: "error", msg: "Please fill all fields" });
      return;
    }

    try {
      await addFeedback({ course: id, rating, comment });
      setRating(0);
      setComment("");
      setSnackbar({ type: "success", msg: "Feedback submitted!" });
      fetchData();
    } catch (err) {
      setSnackbar({
        type: "error",
        msg: err?.response?.data?.message || "Error submitting feedback",
      });
    }
  };

  const formatDuration = (duration) => {
    const num = Number(duration);
    if (!num) return "N/A";
    if (num < 1) return `${Math.round(num * 60)}m`;
    if (num % 1 !== 0) {
      const h = Math.floor(num);
      const m = Math.round((num - h) * 60);
      return `${h}h ${m}m`;
    }
    return `${num}h`;
  };

  if (loading)
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <Typography variant="h6" color="text.secondary">
          Loading Course...
        </Typography>
      </Box>
    );

  if (!course)
    return (
      <Typography sx={{ p: 4, textAlign: "center" }}>
        Course not found
      </Typography>
    );

  const averageRating =
    feedbacks.length > 0
      ? (
          feedbacks.reduce((acc, curr) => acc + curr.rating, 0) /
          feedbacks.length
        ).toFixed(1)
      : 0;

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", py: 6, px: 2 }}>
      <Container maxWidth="lg">
        {/* HERO SECTION */}
        <Fade in timeout={800}>
          <Card
            sx={{
              borderRadius: 6,
              overflow: "hidden",
              boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
              border: "1px solid #e2e8f0",
              mb: 6,
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              minHeight: { md: "520px" }, // Keeps a consistent scale on desktop
              bgcolor: "white",
            }}
          >
            {/* IMAGE CONTAINER */}
            <Box
              sx={{
                width: { xs: "100%", md: "50%" },
                position: "relative",
                bgcolor: "#000", // Dark background for the letterbox effect
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {course.image ? (
                <Box
                  component="img"
                  src={`http://localhost:5000/uploads/${course.image}`}
                  alt={course.title}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "contain", // FIX: Shows full image without cropping text
                    display: "block",
                  }}
                />
              ) : (
                <Box sx={{ fontSize: 80, color: "#94a3b8" }}>{course.title?.charAt(0)}</Box>
              )}

              <Chip
                label={course.type || "Course"}
                color={course.type === "Free" ? "success" : "primary"}
                sx={{
                  position: "absolute",
                  top: 20,
                  left: 20,
                  fontWeight: 800,
                  textTransform: "uppercase",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  zIndex: 1,
                }}
              />
            </Box>

            {/* CONTENT CONTAINER */}
            <CardContent
              sx={{
                p: { xs: 4, md: 6 },
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: 1.5 }}>
                COURSE OVERVIEW
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 900,
                  color: "#1e293b",
                  mb: 2,
                  lineHeight: 1.2,
                  fontSize: { xs: '1.75rem', md: '2.25rem' }
                }}
              >
                {course.title}
              </Typography>

              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
                <Rating value={Number(averageRating)} precision={0.1} readOnly size="small" />
                <Typography variant="body2" sx={{ fontWeight: 700, color: "#475569" }}>
                  {averageRating}
                </Typography>
                <Typography variant="body2" sx={{ color: "#64748b" }}>
                  ({feedbacks.length} Students)
                </Typography>
              </Stack>

              <Typography
                variant="body1"
                sx={{
                  color: "#475569",
                  mb: 4,
                  fontSize: "1rem",
                  lineHeight: 1.8,
                  // Limits description height to keep card visually balanced
                  display: '-webkit-box',
                  WebkitLineClamp: 5,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {course.description}
              </Typography>

              <Box sx={{ mt: "auto" }}>
                <Divider sx={{ mb: 3 }} />
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  justifyContent="space-between"
                  alignItems={{ xs: "flex-start", sm: "center" }}
                  spacing={3}
                >
                  <Stack direction="row" spacing={3} flexWrap="wrap">
                    <Stack spacing={0.5}>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>INSTRUCTOR</Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <PersonIcon sx={{ fontSize: 18, color: "primary.main" }} />
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{course.instructor || "Expert"}</Typography>
                      </Stack>
                    </Stack>

                    <Stack spacing={0.5}>
                      <Typography variant="caption" color="text.secondary" fontWeight={700}>DURATION</Typography>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <TimeIcon sx={{ fontSize: 18, color: "primary.main" }} />
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>{formatDuration(course.duration)}</Typography>
                      </Stack>
                    </Stack>
                  </Stack>

                  <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                    {course.type === "Free" ? (
                      <Typography variant="h5" sx={{ fontWeight: 900, color: "success.main" }}>FREE</Typography>
                    ) : (
                      <Typography variant="h5" sx={{ fontWeight: 900, color: "primary.main", display: 'flex', alignItems: 'center' }}>
                        <RupeeIcon sx={{ fontSize: 24 }} /> {course.price || 0}
                      </Typography>
                    )}
                  </Box>
                </Stack>

                {course.link && (
                  <Button
                    fullWidth
                    variant="contained"
                    href={course.link}
                    target="_blank"
                    endIcon={<LaunchIcon />}
                    sx={{
                      mt: 4,
                      textTransform: "none",
                      borderRadius: 3,
                      fontWeight: 700,
                      py: 1.5,
                      fontSize: "1rem",
                      boxShadow: "0 8px 16px rgba(25,118,210,0.2)",
                    }}
                  >
                    Take Me To Course
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>
        </Fade>

        {/* FEEDBACK SECTION */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
            <ReviewIcon color="primary" />
            <Typography variant="h5" sx={{ fontWeight: 800 }}>Student Reviews</Typography>
        </Stack>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1.5fr" }, gap: 4 }}>
          {/* REVIEW FORM */}
          <Paper elevation={0} sx={{ p: 4, borderRadius: 5, border: "1px solid #e2e8f0", height: "fit-content" }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Rate this course</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Share your experience with the community.</Typography>

            <Rating value={rating} onChange={(e, newVal) => setRating(newVal)} size="large" sx={{ mb: 3 }} />

            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder="What did you think of the content?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              sx={{ mb: 3, "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
            />

            <Button fullWidth variant="contained" size="large" onClick={handleSubmit} sx={{ borderRadius: 3, fontWeight: 700, py: 1.5 }}>
              Post Review
            </Button>
          </Paper>

          {/* FEEDBACK LIST */}
          <Box>
            {feedbacks.length === 0 ? (
              <Box sx={{ textAlign: "center", py: 10, bgcolor: "white", borderRadius: 5, border: "1px dashed #cbd5e1" }}>
                <Typography color="text.secondary">No reviews yet. Be the first to share your thoughts!</Typography>
              </Box>
            ) : (
              feedbacks.map((fb) => (
                <Card key={fb._id} elevation={0} sx={{ mb: 3, p: 3, borderRadius: 5, border: "1px solid #e2e8f0" }}>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar sx={{ bgcolor: "primary.light", fontWeight: "bold" }}>
                      {fb.user?.name?.charAt(0) || "A"}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700}>{fb.user?.name || "Student"}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(fb.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ bgcolor: '#fff7ed', px: 1.5, py: 0.5, borderRadius: 2 }}>
                        <StarIcon sx={{ color: "#faaf00", fontSize: 16 }} />
                        <Typography fontWeight={700} color="#9a3412">{fb.rating}</Typography>
                    </Stack>
                    {user && fb.user?._id === user._id && (
                      <IconButton size="small" color="error" onClick={() => handleDelete(fb._id)}>
                        <DeleteIcon sx={{ fontSize: 20 }} />
                      </IconButton>
                    )}
                  </Stack>
                  <Typography sx={{ color: "#334155", lineHeight: 1.6, pl: 6 }}>{fb.comment}</Typography>
                </Card>
              ))
            )}
          </Box>
        </Box>
      </Container>

      {/* SNACKBAR */}
      <Snackbar open={!!snackbar} autoHideDuration={4000} onClose={() => setSnackbar(null)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
        {snackbar && (
          <Alert severity={snackbar.type} variant="filled" sx={{ borderRadius: 2 }}>
            {snackbar.msg}
          </Alert>
        )}
      </Snackbar>
    </Box>
  );
}