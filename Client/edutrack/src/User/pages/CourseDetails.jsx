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
  FavoriteBorder as FavoriteBorderIcon,
  Favorite as FavoriteIcon,
} from "@mui/icons-material";

import {
  getCourseById,
  getFeedbacks,
  addFeedback,
  deleteFeedback,
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  addToPlanner,
  getPlanner,
  addToCart,
  getPurchasedCourses,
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

  // User State Tracking
  const [wishlistIds, setWishlistIds] = useState([]);
  const [plannerIds, setPlannerIds] = useState([]);
  const [purchased, setPurchased] = useState([]);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [courseRes, feedbackRes, wishlistRes, plannerRes, purchasedRes] = await Promise.all([
        getCourseById(id),
        getFeedbacks(id),
        getWishlist(),
        getPlanner(),
        getPurchasedCourses(),
      ]);

      setCourse(courseRes.data);
      setFeedbacks(feedbackRes.data);

      setWishlistIds(wishlistRes.data.map((item) => String(item.course._id)));
      setPlannerIds(plannerRes.data.map((p) => String(p.course._id)));
      setPurchased(purchasedRes.data.map((id) => String(id)));

    } catch (err) {
      console.error("Error loading data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleWishlist = async (courseId) => {
    const cid = String(courseId);
    try {
      if (wishlistIds.includes(cid)) {
        await removeFromWishlist(cid);
        setWishlistIds((prev) => prev.filter((id) => id !== cid));
        setSnackbar({ type: "info", msg: "Removed from wishlist" });
      } else {
        await addToWishlist(cid);
        setWishlistIds((prev) => [...prev, cid]);
        setSnackbar({ type: "success", msg: "Added to wishlist ❤️" });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEnrollOrBuy = async () => {
    try {
      const cid = String(course._id);
      
      // If it's a "Free" course or user is clicking "Add to Planner"
      if (!plannerIds.includes(cid)) {
        await addToPlanner(cid);
        setPlannerIds((prev) => [...prev, cid]);
        setSnackbar({ type: "success", msg: "Added to planner 📚" });
      }

      // If it's a Paid Edutrack course and user clicked Buy (triggered by handleEnrollOrBuy)
      if (course.type === "Paid" && course.platform?.toLowerCase() === "edutrack" && !purchased.includes(cid)) {
        await addToCart(cid);
        setSnackbar({ type: "success", msg: "Added to cart 🛒" });
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (feedbackId) => {
    try {
      await deleteFeedback(feedbackId);
      setSnackbar({ type: "success", msg: "Review deleted" });
      fetchData();
    } catch (err) {
      setSnackbar({ type: "error", msg: "Delete failed" });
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
      setSnackbar({ type: "error", msg: "Error submitting feedback" });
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
        <Typography variant="h6" color="text.secondary">Loading Course...</Typography>
      </Box>
    );

  if (!course)
    return <Typography sx={{ p: 4, textAlign: "center" }}>Course not found</Typography>;

  const courseId = String(course._id);
  const isWishlisted = wishlistIds.includes(courseId);
  const isPlanned = plannerIds.includes(courseId);
  const isEdutrack = course.platform?.toLowerCase() === "edutrack";

  const averageRating = feedbacks.length > 0
    ? (feedbacks.reduce((acc, curr) => acc + curr.rating, 0) / feedbacks.length).toFixed(1)
    : 0;

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", py: 6, px: 2 }}>
      <Container maxWidth="lg">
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
              minHeight: { md: "520px" },
              bgcolor: "white",
            }}
          >
            <Box
              sx={{
                width: { xs: "100%", md: "50%" },
                position: "relative",
                bgcolor: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {course.image ? (
                <Box
                  component="img"
src={
  course.image?.startsWith("http")
    ? course.image
    : `${import.meta.env.VITE_API_URL}/uploads/${course.image}`
}                  alt={course.title}
                  sx={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              ) : (
                <Box sx={{ fontSize: 80, color: "#94a3b8" }}>{course.title?.charAt(0)}</Box>
              )}

              <Chip
                label={course.type || "Course"}
                color={course.type === "Free" ? "success" : "primary"}
                sx={{ position: "absolute", top: 20, left: 20, fontWeight: 800, textTransform: "uppercase" }}
              />
            </Box>

            <CardContent sx={{ p: { xs: 4, md: 6 }, flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <Typography variant="overline" color="primary" sx={{ fontWeight: 800, letterSpacing: 1.5 }}>
                COURSE OVERVIEW
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 900, color: "#1e293b", mb: 2, lineHeight: 1.2 }}>
                {course.title}
              </Typography>

              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 3 }}>
                <Rating value={Number(averageRating)} precision={0.1} readOnly size="small" />
                <Typography variant="body2" sx={{ fontWeight: 700 }}>{averageRating}</Typography>
                <Typography variant="body2" color="text.secondary">({feedbacks.length} Students)</Typography>
              </Stack>

              <Typography variant="body1" sx={{ color: "#475569", mb: 4, lineHeight: 1.8 }}>
                {course.description}
              </Typography>

              <Box sx={{ mt: "auto" }}>
                <Divider sx={{ mb: 3 }} />
                <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems="center" spacing={3}>
                  <Stack direction="row" spacing={3}>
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
                  <Box>
                    {course.type === "Free" ? (
                      <Typography variant="h5" sx={{ fontWeight: 900, color: "success.main" }}>FREE</Typography>
                    ) : (
                      <Typography variant="h5" sx={{ fontWeight: 900, color: "primary.main", display: 'flex', alignItems: 'center' }}>
                        <RupeeIcon sx={{ fontSize: 24 }} /> {course.price || 0}
                      </Typography>
                    )}
                  </Box>
                </Stack>

                {/* SIMPLIFIED UI ACTION BUTTONS */}
                <Box
                  sx={{
                    display: "flex",
                    gap: 2,
                    mt: 4,
                    flexWrap: "wrap",
                  }}
                >
                  {/* WISHLIST */}
                  <IconButton
                    onClick={() => handleWishlist(course._id)}
                    sx={{
                      border: "1px solid #e2e8f0",
                      borderRadius: 3,
                      width: 56,
                      height: 56,
                    }}
                  >
                    {isWishlisted ? (
                      <FavoriteIcon sx={{ color: "red" }} />
                    ) : (
                      <FavoriteBorderIcon />
                    )}
                  </IconButton>

                  {/* PLANNER BUTTON - ALWAYS VISIBLE */}
                  <Button
                    variant="contained"
                    color={isPlanned ? "success" : "primary"}
                    onClick={handleEnrollOrBuy}
                    disabled={isPlanned}
                    sx={{
                      borderRadius: 3,
                      fontWeight: 700,
                      px: 4,
                      py: 1.5,
                      minWidth: 170,
                      textTransform: "none",
                    }}
                  >
                    {isPlanned ? "Added to Planner" : "Add to Planner"}
                  </Button>

                  {/* BUY BUTTON ONLY FOR EDUTRACK PAID */}
                  {course.type === "Paid" && isEdutrack && (
                    <Button
                      variant="contained"
                      color="secondary"
                      onClick={handleEnrollOrBuy}
                      sx={{
                        borderRadius: 3,
                        fontWeight: 700,
                        px: 4,
                        py: 1.5,
                        minWidth: 170,
                        textTransform: "none",
                      }}
                    >
                      Buy Course
                    </Button>
                  )}

                  {/* COURSE LINK BUTTON - ALWAYS VISIBLE */}
                  <Button
                    variant="outlined"
                    href={course.link || "#"}
                    target="_blank"
                    endIcon={<LaunchIcon />}
                    disabled={!course.link}
                    sx={{
                      borderRadius: 3,
                      fontWeight: 700,
                      px: 4,
                      py: 1.5,
                      textTransform: "none",
                    }}
                  >
                    {course.link
                      ? "Take Me To Course"
                      : "Course Link Not Available"}
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Fade>

        {/* FEEDBACK LISTING */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
          <ReviewIcon color="primary" />
          <Typography variant="h5" sx={{ fontWeight: 800 }}>Student Reviews</Typography>
        </Stack>

        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr 1.5fr" }, gap: 4 }}>
          <Paper elevation={0} sx={{ p: 4, borderRadius: 5, border: "1px solid #e2e8f0", height: "fit-content" }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Rate this course</Typography>
            <Rating value={rating} onChange={(e, newVal) => setRating(newVal)} size="large" sx={{ mb: 3 }} />
            <TextField
              fullWidth multiline rows={4} placeholder="What did you think of the content?"
              value={comment} onChange={(e) => setComment(e.target.value)}
              sx={{ mb: 3, "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
            />
            <Button fullWidth variant="contained" size="large" onClick={handleSubmit} sx={{ borderRadius: 3, fontWeight: 700 }}>
              Post Review
            </Button>
          </Paper>

          <Box>
            {feedbacks.length === 0 ? (
              <Box sx={{ textAlign: "center", py: 10, bgcolor: "white", borderRadius: 5, border: "1px dashed #cbd5e1" }}>
                <Typography color="text.secondary">No reviews yet.</Typography>
              </Box>
            ) : (
              feedbacks.map((fb) => (
                <Card key={fb._id} elevation={0} sx={{ mb: 3, p: 3, borderRadius: 5, border: "1px solid #e2e8f0" }}>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Avatar sx={{ bgcolor: "primary.light" }}>{fb.user?.name?.charAt(0) || "A"}</Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700}>{fb.user?.name || "Student"}</Typography>
                      <Typography variant="caption" color="text.secondary">{new Date(fb.createdAt).toLocaleDateString()}</Typography>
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

      <Snackbar open={!!snackbar} autoHideDuration={4000} onClose={() => setSnackbar(null)} anchorOrigin={{ vertical: "bottom", horizontal: "right" }}>
        {snackbar && <Alert severity={snackbar.type} variant="filled" sx={{ borderRadius: 2 }}>{snackbar.msg}</Alert>}
      </Snackbar>
    </Box>
  );
}