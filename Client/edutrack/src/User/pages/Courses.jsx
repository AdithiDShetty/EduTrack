import { useEffect, useState } from "react";
import {
  Box, Typography, TextField, Grid, Card, CardContent,
  IconButton, Chip, Button, InputAdornment, Snackbar, Alert,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";

import { getCourses, getCategories } from "../../Admin/services/adminApi";
import {
  getWishlist, addToWishlist, removeFromWishlist,
  addToPlanner, getPlanner, addToCart, getPurchasedCourses,
} from "../services/userApi";

import { useCart } from "../../context/CartContext";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [categories, setCategories] = useState([]);
  // const [showAll, setShowAll] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");

  const [wishlistIds, setWishlistIds] = useState([]);
  const [plannerIds, setPlannerIds] = useState([]);
  const [purchased, setPurchased] = useState([]);
  const [snackbarType, setSnackbarType] = useState(null);

  // Get cartIds and addItem from Context
  const { addItem, cartIds } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
    fetchCategories();
    fetchWishlist();
    fetchPlanner();
    fetchPurchased();
    // Removed local fetchCart
  }, []);

  useEffect(() => {
    applyFilters();
  }, [search, category, type, courses]);

  const fetchCourses = async () => {
    const res = await getCourses();
    setCourses(res.data);
    setFiltered(res.data);
  };

  const fetchCategories = async () => {
    const res = await getCategories();
    setCategories(["All", ...res.data.map((c) => c.name)]);
  };

  const fetchWishlist = async () => {
    const res = await getWishlist();
    const ids = res.data.map((item) => String(item.course._id));
    setWishlistIds(ids);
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

  const applyFilters = () => {
    let data = [...courses];
    if (search) data = data.filter((c) => c.title.toLowerCase().includes(search.toLowerCase()));
    if (category !== "All") data = data.filter((c) => c.category?.name === category);
    if (type !== "All") data = data.filter((c) => c.type === type);
    setFiltered(data);
  };

  const formatDuration = (duration) => {
    if (!duration) return "";

    const str = String(duration).trim();
    
    // Check for the "6 Months" format first
    if (str.includes(" ")) {
      const [val, unit] = str.split(" ");
      if (unit === "Minutes") return `${val}m`;
      if (unit === "Hours") return `${val}h`;
      if (unit === "Months") return `${val} mo`;
      if (unit === "Years") return `${val} yr`;
      return str;
    }

    // Handle old numeric formats
    const num = Number(duration);
    if (isNaN(num)) return ""; 

    if (num < 1) return `${Math.round(num * 60)}m`;
    
    if (num % 1 !== 0) {
      const h = Math.floor(num);
      const m = Math.round((num - h) * 60);
      return `${h}h ${m}m`;
    }
    
    return `${num}h`;
  };
  const handleWishlist = async (id) => {
    const cid = String(id);
    try {
      if (wishlistIds.includes(cid)) {
        await removeFromWishlist(cid);
        setWishlistIds((prev) => prev.filter((item) => item !== cid));
      } else {
        await addToWishlist(cid);
        setWishlistIds((prev) => [...prev, cid]);
      }
    } catch (err) {
      console.error("Wishlist error:", err);
      fetchWishlist();
    }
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
        // Updated to use cartIds from context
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

  return (
    <Box sx={{ p: 4, background: "#f8fafc", minHeight: "100vh" }}>
      <Box sx={{ maxWidth: "1200px", margin: "auto" }}>
        <Typography sx={{ fontWeight: 700, fontSize: 40, fontFamily: "serif", letterSpacing: "0.5px" }}>
          Browse Courses
        </Typography>
        <Typography sx={{ color: "#64748b", mb: 3 }}>
          Discover courses across multiple platforms.
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ background: "#fff", borderRadius: 2 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          <Box sx={{ display: "flex", gap: 1 }}>
            {["All", "Free", "Paid"].map((t) => (
              <Chip
                key={t}
                label={t}
                clickable
                onClick={() => setType(t)}
                sx={{
                  background: type === t ? "#1976d2" : "#e5e7eb",
                  color: type === t ? "#fff" : "#000",
                  minWidth: 60,
                }}
              />
            ))}
          </Box>
        </Box>

        <Box
  sx={{
    display: "flex",
    flexWrap: "wrap",
    gap: 1,
    mb: 3,
    width: "100%",
  }}
>
  {categories.map((cat) => (
    <Chip
      key={cat}
      label={cat}
      clickable
      onClick={() => setCategory(cat)}
      sx={{
        background: category === cat ? "#1976d2" : "#e5e7eb",
        color: category === cat ? "#fff" : "#000",
        fontSize: 13,
        px: 0.5,

        "&:hover": {
          background: category === cat ? "#1565c0" : "#d1d5db",
        },
      }}
    />
  ))}
</Box>

        <Grid container spacing={3}>
          {filtered.map((course) => {
            const courseId = String(course._id);
            const isPurchased = purchased.includes(courseId);
            const isPlanned = plannerIds.includes(courseId);
            const isInCart = cartIds.includes(courseId); // Reactive from context
            const isEdutrack = course.platform?.toLowerCase() === "edutrack";

            return (
              <Grid item key={course._id} xs={12} sm={6} md={3} lg={3} sx={{ display: "flex", justifyContent: "center" }}>
                <Card
                  onClick={() => navigate(`/courses/${course._id}`)}
                  sx={{
                    cursor: "pointer", width: 280, height: 380, display: "flex",
                    flexDirection: "column", justifyContent: "space-between",
                    borderRadius: 4, boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
                    transition: "0.3s", "&:hover": { transform: "translateY(-5px)" },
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
                        <Box sx={{ px: 1, py: 0.3, fontSize: 10, borderRadius: 2, background: "#e0f2fe", color: "#0284c7" }}>
                          {course.category?.name}
                        </Box>
                        <Box sx={{ px: 1, py: 0.3, fontSize: 10, borderRadius: 2, background: course.type === "Free" ? "#dcfce7" : "#fee2e2", color: course.type === "Free" ? "#16a34a" : "#dc2626" }}>
                          {course.type === "Free" ? "Free" : `₹${course.price}`}
                        </Box>
                      </Box>
                      <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleWishlist(course._id); }}>
                        {wishlistIds.includes(courseId) ? <FavoriteIcon sx={{ color: "red" }} /> : <FavoriteBorderIcon />}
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
                        <Button fullWidth variant="contained" color="success" onClick={(e) => e.stopPropagation()} sx={{ mt: 1, borderRadius: 2, textTransform: "none" }}>Purchased</Button>
                      ) : isPlanned ? (
                        <Button fullWidth variant="outlined" onClick={(e) => e.stopPropagation()} sx={{ mt: 1, borderRadius: 2, textTransform: "none" }}>In Planner</Button>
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
    </Box>
  );
}