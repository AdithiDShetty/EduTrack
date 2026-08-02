import { useEffect, useState } from "react";
import {
  Box, Typography, Grid, Card, CardContent,
  IconButton, Button, Snackbar, Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

import {
  getWishlist, removeFromWishlist, addToPlanner,
  getPlanner, addToCart, getPurchasedCourses,
} from "../services/userApi";

import { useCart } from "../../context/CartContext";

export default function Wishlist() {
  const [items, setItems] = useState([]);
  const [plannerIds, setPlannerIds] = useState([]);
  const [purchased, setPurchased] = useState([]);
  const [snackbarType, setSnackbarType] = useState(null);

  // Use shared cartIds and addItem from context
  const { addItem, cartIds } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetchWishlist();
    fetchPlanner();
    fetchPurchased();
    // Removed local fetchCart
  }, []);

  const fetchWishlist = async () => {
    const res = await getWishlist();
    setItems(res.data);
  };

  const fetchPlanner = async () => {
    const res = await getPlanner();
    const ids = res.data.map((p) => String(p.course._id));
    setPlannerIds(ids);
  };

  const fetchPurchased = async () => {
    const res = await getPurchasedCourses();
    const ids = res.data.map((id) => String(id));
    setPurchased(ids);
  };

  const handleRemove = async (id) => {
    await removeFromWishlist(id);
    setItems((prev) => prev.filter((item) => item.course._id !== id));
  };

  const handleEnrollOrBuy = async (course) => {
    try {
      const id = String(course._id);
      if (purchased.includes(id)) return;

      if (course.type === "Free") {
        if (!plannerIds.includes(id)) {
          await addToPlanner(id);
          setPlannerIds((prev) => [...prev, id]);
        }
        setSnackbarType("planner");
      } else {
        // Syncing with context
        if (!cartIds.includes(id)) {
          await addToCart(id);
          addItem({ course });
        }
        setSnackbarType("cart");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const formatDuration = (duration) => {
    const num = Number(duration);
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
      <Box sx={{ height: "70vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
        <FavoriteBorderIcon sx={{ fontSize: 80, color: "#cbd5e1" }} />
        <Typography sx={{ fontSize: 22, fontWeight: 600, mt: 2 }}>Your wishlist is empty</Typography>
        <Typography sx={{ color: "#64748b", mt: 1 }}>Browse courses and tap the heart icon to save them here.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, background: "#f8fafc", minHeight: "100vh" }}>
      <Typography sx={{ fontWeight: 700, fontSize: 40, fontFamily: "serif", letterSpacing: "0.5px" }}>Wishlist</Typography>
      <Typography sx={{ color: "#64748b", mb: 3 }}>{items.length} courses saved</Typography>

      <Grid container spacing={3}>
        {items.map((item) => {
          const course = item.course;
          const courseId = String(course._id);
          const isPurchased = purchased.includes(courseId);
          const isPlanned = plannerIds.includes(courseId);
          const isInCart = cartIds.includes(courseId); // Reactive from context
          const isEdutrack = course.platform?.toLowerCase() === "edutrack";

          return (
            <Grid item xs={12} sm={6} md={3} lg={3} key={item._id} sx={{ display: "flex", justifyContent: "center" }}>
              <Card
                onClick={() => navigate(`/courses/${course._id}`)}
                sx={{
                  width: 280, height: 380, display: "flex", flexDirection: "column",
                  justifyContent: "space-between", borderRadius: 4, cursor: "pointer",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.06)", transition: "0.3s",
                  "&:hover": { transform: "translateY(-5px)" },
                }}
              >
                {course.image ? (
                  <img src={
  course.image?.startsWith("http")
    ? course.image
    : `${import.meta.env.VITE_API_URL}/uploads/${course.image}`
} alt="" style={{ width: "100%", height: 150, objectFit: "cover" }} />
                ) : (
                  <Box sx={{ height: 150, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: "#cbd5e1", background: "#f1f5f9" }}>
                    {course.title?.charAt(0)}
                  </Box>
                )}

                <CardContent sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Box sx={{ px: 1, py: 0.3, fontSize: 10, borderRadius: 2, background: "#e0f2fe", color: "#0284c7" }}>{course.category?.name}</Box>
                      <Box sx={{ px: 1, py: 0.3, fontSize: 10, borderRadius: 2, background: course.type === "Free" ? "#dcfce7" : "#fee2e2", color: course.type === "Free" ? "#16a34a" : "#dc2626" }}>
                        {course.type === "Free" ? "Free" : `₹${course.price}`}
                      </Box>
                    </Box>
                    <IconButton onClick={(e) => { e.stopPropagation(); handleRemove(course._id); }}>
                      <FavoriteIcon sx={{ color: "red" }} />
                    </IconButton>
                  </Box>

                  <Typography sx={{ fontWeight: 600, fontSize: 14, height: 40, overflow: "hidden" }}>{course.title}</Typography>
                  <Typography sx={{ fontSize: 12, color: "#64748b", height: 36, overflow: "hidden" }}>{course.description}</Typography>

                  <Box sx={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", mt: 0.5 }}>
                    <span style={{ fontWeight: 500 }}>{course.platform} {course.instructor && ` • ${course.instructor}`}</span>
                    <span>{formatDuration(course.duration)}</span>
                  </Box>

                  <Box sx={{ mt: "auto" }}>
                    {isPurchased ? (
                      <Button fullWidth variant="contained" color="success" sx={{ mt: 1, borderRadius: 2, textTransform: "none" }} onClick={(e) => e.stopPropagation()}>Purchased</Button>
                    ) : isPlanned ? (
                      <Button fullWidth variant="outlined" sx={{ mt: 1, borderRadius: 2, textTransform: "none" }} onClick={(e) => e.stopPropagation()}>In Planner</Button>
                    ) : (
                      <>
                        {course.type === "Free" ? (
                          <Button fullWidth variant="contained" sx={{ mt: 1, borderRadius: 2, textTransform: "none", fontSize: 12 }} onClick={(e) => { e.stopPropagation(); handleEnrollOrBuy(course); }}>Enroll</Button>
                        ) : (
                          <>
                            {isEdutrack ? (
                              isInCart ? (
                                <Button fullWidth variant="outlined" color="success" sx={{ mt: 1, borderRadius: 2, textTransform: "none", fontSize: 12 }} onClick={(e) => e.stopPropagation()}>Added to Cart</Button>
                              ) : (
                                <Button fullWidth variant="contained" sx={{ mt: 1, borderRadius: 2, textTransform: "none", fontSize: 12 }} onClick={(e) => { e.stopPropagation(); handleEnrollOrBuy(course); }}>Buy</Button>
                              )
                            ) : (
                              <Button fullWidth variant="contained" color="secondary" sx={{ mt: 1, borderRadius: 2, textTransform: "none", fontSize: 12 }} onClick={(e) => { e.stopPropagation(); navigate(`/courses/${course._id}`); }}>View on {course.platform}</Button>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Snackbar open={!!snackbarType} autoHideDuration={2500} onClose={() => setSnackbarType(null)} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbarType(null)} severity="success" variant="filled">
          {snackbarType === "cart" ? "Added to cart 🛒" : "Added to planner 📚"}
        </Alert>
      </Snackbar>
    </Box>
  );
}