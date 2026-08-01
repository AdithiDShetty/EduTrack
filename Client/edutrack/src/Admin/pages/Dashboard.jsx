import React, { useEffect, useState } from "react";
import {
  getUsers,
  getCourses,
  getCategories,
  getAllOrders,
} from "../services/adminApi";

import {
  Users,
  BookOpen,
  ShoppingCart,
  CreditCard,
  TrendingUp,
} from "lucide-react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    courses: 0,
    categories: 0,
    freeCourses: 0,
    paidCourses: 0,
  });

  const [totalOrders, setTotalOrders] = useState(0);
  const [revenue, setRevenue] = useState(0);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, coursesRes, categoriesRes, ordersRes] = await Promise.all([
        getUsers(),
        getCourses(),
        getCategories(),
        getAllOrders(),
      ]);

      const allCourses = coursesRes.data || [];
      const orders = ordersRes.data || [];

      const freeCourses = allCourses.filter((c) => c.type?.toLowerCase() === "free").length;
      const paidCourses = allCourses.filter((c) => c.type?.toLowerCase() === "paid").length;

      const totalRevenue = orders
        .filter((o) => o.status === "approved")
        .reduce((acc, o) => acc + o.totalAmount, 0);

      const latestOrders = orders
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

      setStats({
        users: usersRes.data.length || 0,
        courses: allCourses.length || 0,
        categories: categoriesRes.data.length || 0,
        freeCourses,
        paidCourses,
      });

      setTotalOrders(orders.length);
      setRevenue(totalRevenue);
      setRecentOrders(latestOrders);
    } catch (err) {
      console.error("Dashboard error:", err);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Dashboard</h1>
      <p style={styles.subtitle}>
        Welcome back, Admin. Here's what's happening on <strong>EduTrack</strong>.
      </p>

      {/* TOP CARDS */}
      <div style={styles.cardGrid}>
        <StatCard
          title="Total Users"
          value={stats.users}
          sub="Registered Users"
          icon={<Users size={22} color="#64748b" strokeWidth={1.5} />}
        />

        <StatCard
          title="Total Courses"
          value={stats.courses}
          sub="Across all categories"
          icon={<BookOpen size={22} color="#64748b" strokeWidth={1.5} />}
        />

        <StatCard
          title="Orders"
          value={totalOrders}
          sub="Orders placed"
          icon={<ShoppingCart size={22} color="#64748b" strokeWidth={1.5} />}
        />

        <StatCard
          title="Revenue"
          value={`₹${revenue.toLocaleString()}`}
          sub="Verified payments"
          icon={<CreditCard size={22} color="#64748b" strokeWidth={1.5} />}
        />
      </div>

      {/* LOWER SECTION */}
      <div style={styles.bottomLayout}>
        {/* RECENT ORDERS */}
        <div style={styles.mainBox}>
          <h3 style={styles.boxTitle}>Recent Orders</h3>
          <div style={styles.orderList}>
            {recentOrders.length === 0 ? (
              <p style={{ color: "#64748b" }}>No orders yet</p>
            ) : (
              recentOrders.map((order) => (
                <div key={order._id} style={styles.orderRow}>
                  <div>
                    <div style={styles.orderUser}>{order.userId?.name || "User Name"}</div>
                    <div style={styles.orderCourse}>
                      {order.items?.[0]?.course?.title || "Course Title"}
                    </div>
                  </div>

                  <div style={styles.orderRightSide}>
                    <div style={styles.orderAmount}>₹{order.totalAmount}</div>
                    <div
                      style={{
                        ...styles.orderStatus,
                        color:
                          order.status === "approved"
                            ? "#10b981"
                            : order.status === "pending"
                            ? "#f59e0b"
                            : "#ef4444",
                      }}
                    >
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* QUICK STATS */}
        <div style={styles.sideBox}>
          <h3 style={styles.boxTitle}>
            <TrendingUp size={20} style={{ marginRight: 10, verticalAlign: 'middle', color: '#2563eb' }} />
            Quick Stats
          </h3>

          <QuickStatRow label="Categories" value={stats.categories} />
          <QuickStatRow label="Free courses" value={stats.freeCourses} />
          <QuickStatRow label="Paid courses" value={stats.paidCourses} />
          <QuickStatRow label="Active users" value={stats.users} />
         
        </div>
      </div>
    </div>
  );
}

// ================= INTERNAL COMPONENTS =================

const StatCard = ({ title, value, sub, icon }) => (
  <div style={styles.card}>
    <div style={styles.cardHeader}>
      <span style={styles.cardLabel}>{title}</span>
      {icon}
    </div>
    <h2 style={styles.cardValue}>{value}</h2>
    <p style={styles.cardSub}>{sub}</p>
  </div>
);

const QuickStatRow = ({ label, value, isLast }) => (
  <div style={{ ...styles.statRow, borderBottom: isLast ? "none" : "1px solid rgba(0,0,0,0.05)" }}>
    <span style={styles.statLabel}>{label}</span>
    <span style={styles.statValue}>{value}</span>
  </div>
);

// ================= STYLES =================

const styles = {
  container: {
    padding: "40px 60px",
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "stretch", // Ensures children take full width of the dashboard area
    boxSizing: "border-box",
  },

  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "48px",
    fontWeight: "800",
    color: "#0f172a",
    margin: "0",
    lineHeight: "1.2",
  },

  subtitle: {
    color: "#64748b",
    fontSize: "16px",
    margin: "8px 0 40px 0",
  },

  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "24px",
    width: "100%",
    marginBottom: "40px",
  },

  card: {
    background: "#fff",
    padding: "24px",
    borderRadius: "16px",
    border: "1px solid #e2e8f0",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    minHeight: "160px",
  },

  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
  },

  cardLabel: { 
    color: "#64748b", 
    fontSize: "14px", 
    fontWeight: "500" 
  },

  cardValue: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "40px",
    fontWeight: "700",
    margin: "8px 0",
    color: "#0f172a",
  },

  cardSub: {
    fontSize: "13px",
    color: "#94a3b8",
  },

  bottomLayout: {
    display: "grid",
    gridTemplateColumns: "1.8fr 1fr",
    gap: "32px",
    width: "100%",
    alignItems: "start",
  },

  mainBox: {
    background: "#fff",
    padding: "32px",
    borderRadius: "24px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
  },

  sideBox: {
    background: "#eff6ff", // The soft blue from your screenshot
    padding: "32px",
    borderRadius: "24px",
  },

  boxTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "24px",
    fontWeight: "700",
    marginBottom: "24px",
    color: "#1e3a8a",
  },

  orderList: {
    display: "flex",
    flexDirection: "column",
  },

  orderRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 0",
    borderBottom: "1px solid #f1f5f9",
  },

  orderUser: { 
    fontWeight: "600", 
    fontSize: "15px",
    color: "#0f172a" 
  },

  orderCourse: { 
    fontSize: "13px", 
    color: "#64748b",
    marginTop: "2px" 
  },

  orderRightSide: {
    textAlign: "right"
  },

  orderAmount: { 
    fontWeight: "700", 
    fontSize: "15px",
    color: "#0f172a" 
  },

  orderStatus: { 
    fontSize: "12px", 
    fontWeight: "600",
    marginTop: "2px" 
  },

  statRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "14px 0",
  },

  statLabel: { 
    color: "#475569",
    fontSize: "15px"
  },

  statValue: { 
    fontWeight: "700",
    color: "#0f172a",
    fontSize: "15px"
  },
};