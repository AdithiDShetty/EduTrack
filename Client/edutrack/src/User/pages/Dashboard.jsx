import React, { useEffect, useState } from "react";
import {
  Grid, Card, CardContent, Typography, Box, Button, IconButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { BookOpen, Heart, Calendar, Trophy } from "lucide-react";
import {
  getCourses, getWishlist, getPlanner, addToWishlist, removeFromWishlist, addToPlanner, addToCart,
} from "../services/userApi";

export default function Dashboard() {
  const [stats, setStats] = useState({ totalCourses: 0, wishlist: 0, planner: 0, completed: 0 });
  const [plannerCourses, setPlannerCourses] = useState([]);
  const [courses, setCourses] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [plannerIds, setPlannerIds] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const [coursesRes, wishlistRes, plannerRes] = await Promise.all([getCourses(), getWishlist(), getPlanner()]);
      const plannerData = plannerRes.data || [];
      const wishlistData = wishlistRes.data || [];
      const completedCourses = plannerData.filter((p) => p.status?.toLowerCase().trim() === "completed").length;

      setStats({ 
        totalCourses: coursesRes.data.length || 0, 
        wishlist: wishlistData.length || 0, 
        planner: plannerData.length || 0, 
        completed: completedCourses 
      });
      setPlannerCourses(plannerData);
      setCourses(coursesRes.data);
      setWishlistIds(wishlistData.map((w) => String(w.course._id)));
      setPlannerIds(plannerData.map((p) => String(p.course._id)));
    } catch (err) { console.error("Dashboard error:", err); }
  };

  const toggleWishlist = async (courseId) => {
    try {
      const cid = String(courseId);
      wishlistIds.includes(cid) ? await removeFromWishlist(cid) : await addToWishlist(cid);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleEnrollOrBuy = async (course) => {
    try {
      const id = String(course._id);
      if (!plannerIds.includes(id)) await addToPlanner(id);
      if (course.type !== "Free") { 
        await addToCart(id); 
        alert("Added to cart + planner 🛒📚"); 
      }
      else { alert("Added to planner 📚"); }
      fetchData();
    } catch (err) { console.error(err); }
  };

  return (
    <div style={styles.container}>
      <Typography sx={{ fontWeight: 700, fontSize: 40, fontFamily: "serif", letterSpacing: "0.5px" }}>Dashboard</Typography>
      <p style={styles.subtitle}>Welcome back! Here's your learning overview.</p>

      <div style={styles.cardGrid}>
        <StatCard title="Total Courses" value={stats.totalCourses} sub="Available to explore" icon={<BookOpen size={20} />} />
        <StatCard title="Wishlist" value={stats.wishlist} sub="Courses saved" icon={<Heart size={20} />} />
        <StatCard title="In Planner" value={stats.planner} sub="Ongoing courses" icon={<Calendar size={20} />} />
        <StatCard title="Completed" value={stats.completed} sub={`${stats.planner > 0 ? Math.round((stats.completed / stats.planner) * 100) : 0}% completion rate`} icon={<Trophy size={20} />} />
      </div>

      <div style={styles.bottomLayout}>
        <div style={styles.mainBox}>
          <h3 style={styles.boxTitle}>Progress Overview</h3>
          {plannerCourses.length === 0 ? <p style={{ color: "#64748b" }}>No courses in planner</p> : 
            plannerCourses.map((item) => (
              <div key={item._id} style={styles.progressRow} onClick={() => navigate(`/courses/${item.course._id}`)}>
                <div style={styles.progressHeader}><span>{item.course?.title}</span><span style={{ color: "#64748b" }}>{item.status}</span></div>
                <div style={styles.progressBar}><div style={{ ...styles.progressFill, width: item.status?.toLowerCase() === "completed" ? "100%" : item.status?.toLowerCase() === "ongoing" ? "60%" : "10%" }} /></div>
              </div>
            ))
          }
        </div>
        <div style={styles.sideBox}>
          <h3 style={styles.boxTitle}>Quick Stats</h3>
          <StatRow label="Free courses" value={courses.filter(c => c.type === "Free").length} />
          <StatRow label="Paid courses" value={courses.filter(c => c.type === "Paid").length} />
          <StatRow label="Categories" value={[...new Set(courses.map(c => c.category?.name))].length} />
        </div>
      </div>

      <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, px: 1, marginTop: 4 }}>Recommended for You</Typography>
      <Grid container spacing={3}>
        {courses.slice(0, 4).map((course) => {
          const isEdutrack = course.platform?.toLowerCase() === "edutrack";
          const isPlanned = plannerIds.includes(String(course._id));

          return (
            <Grid item key={course._id} xs={12} sm={6} md={3} lg={3} sx={{ display: "flex", justifyContent: "center" }}>
              <Card
                onClick={() => navigate(`/courses/${course._id}`)}
                sx={{
                  marginTop: 1, width: 270, height: 380, display: "flex", flexDirection: "column",
                  justifyContent: "space-between", borderRadius: 4, cursor: "pointer",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.06)", transition: "0.3s", "&:hover": { transform: "translateY(-5px)" },
                }}
              >
                {course.image ? <img src={
  course.image?.startsWith("http")
    ? course.image
    : `${import.meta.env.VITE_API_URL}/uploads/${course.image}`
} alt="" style={{ width: "100%", height: 150, objectFit: "cover" }} /> : 
                  <Box sx={{ height: 150, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, color: "#cbd5e1", background: "#f1f5f9" }}>{course.title?.charAt(0)}</Box>
                }
                <CardContent sx={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5 }}>
                    <Box sx={{ display: "flex", gap: 1 }}>
                      <Box sx={{ px: 1, py: 0.3, fontSize: 10, borderRadius: 2, background: "#e0f2fe", color: "#0284c7" }}>{course.category?.name || "Category"}</Box>
                      <Box sx={{ px: 1, py: 0.3, fontSize: 10, borderRadius: 2, background: course.type === "Free" ? "#dcfce7" : "#fee2e2", color: course.type === "Free" ? "#16a34a" : "#dc2626" }}>{course.type === "Free" ? "Free" : `₹${course.price}`}</Box>
                    </Box>
                    <IconButton size="small" onClick={(e) => { e.stopPropagation(); toggleWishlist(course._id); }}>
                      {wishlistIds.includes(String(course._id)) ? <FavoriteIcon sx={{ color: "red" }} /> : <FavoriteBorderIcon />}
                    </IconButton>
                  </Box>
                  <Typography sx={{ fontWeight: 600, fontSize: 14, height: 40, overflow: "hidden" }}>{course.title}</Typography>
                  <Typography sx={{ fontSize: 12, color: "#64748b", height: 36, overflow: "hidden" }}>{course.description}</Typography>
                  <Box sx={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#94a3b8", mt: 0.5 }}>
                    <span style={{ fontWeight: 500 }}>{course.platform}{course.instructor && ` • ${course.instructor}`}</span>
                    <span>{course.duration}h</span>
                  </Box>
                  <Box sx={{ mt: "auto" }}>
                    {course.type === "Free" ? (
                      <Button
                        fullWidth
                        variant="contained"
                        sx={{ mt: 1, borderRadius: 2, textTransform: "none", fontSize: 12 }}
                        disabled={isPlanned}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEnrollOrBuy(course);
                        }}
                      >
                        {isPlanned ? "Planned" : "Enroll"}
                      </Button>
                    ) : isEdutrack ? (
                      <Button
                        fullWidth
                        variant="contained"
                        sx={{ mt: 1, borderRadius: 2, textTransform: "none", fontSize: 12 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEnrollOrBuy(course);
                        }}
                      >
                        Buy
                      </Button>
                    ) : (
                      <Button
                        fullWidth
                        variant="contained"
                        color="secondary"
                        sx={{ mt: 1, borderRadius: 2, textTransform: "none", fontSize: 12 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/courses/${course._id}`);
                        }}
                      >
                        View on {course.platform}
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </div>
  );
}

const StatCard = ({ title, value, sub, icon }) => (
  <div style={styles.card}><div style={styles.cardHeader}><span style={{ color: "#64748b" }}>{title}</span>{icon}</div><h2 style={styles.cardValue}>{value}</h2><p style={styles.cardSub}>{sub}</p></div>
);

const StatRow = ({ label, value }) => (
  <div style={styles.statRow}><span>{label}</span><span style={{ fontWeight: "600" }}>{value}</span></div>
);

const styles = {
  container: { padding: "40px 60px", fontFamily: "'Inter', sans-serif", backgroundColor: "#f8fafc", minHeight: "100vh" },
  subtitle: { color: "#64748b", marginBottom: "40px" },
  cardGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px", marginBottom: "40px" },
  card: { background: "#fff", padding: "24px", borderRadius: "16px", border: "1px solid #e2e8f0" },
  cardHeader: { display: "flex", justifyContent: "space-between" },
  cardValue: { fontSize: "32px", fontWeight: "700", margin: "10px 0" },
  cardSub: { fontSize: "13px", color: "#94a3b8" },
  bottomLayout: { display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: "32px" },
  mainBox: { background: "#fff", padding: "32px", borderRadius: "24px", border: "1px solid #e2e8f0" },
  sideBox: { background: "#eff6ff", padding: "32px", borderRadius: "24px" },
  boxTitle: { fontFamily: "'Playfair Display', serif", fontSize: "22px", marginBottom: "20px" },
  progressRow: { marginBottom: "16px", cursor: 'pointer' },
  progressHeader: { display: "flex", justifyContent: "space-between", marginBottom: "6px", fontSize: "14px" },
  progressBar: { height: "8px", background: "#e2e8f0", borderRadius: "6px" },
  progressFill: { height: "100%", background: "#2563eb", borderRadius: "6px", transition: "width 0.4s ease" },
  statRow: { display: "flex", justifyContent: "space-between", marginBottom: "12px" },
};