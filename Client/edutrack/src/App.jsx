import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./auth/Login";
import Register from "./auth/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthProvider from "./context/AuthContext";
import LoginSelection from "./auth/LoginSelection";

// Admin Auth Pages
import AdminLogin from "./Admin/pages/AdminLogin";
import AdminRegister from "./Admin/pages/AdminRegister";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout"; // Ensure this import is correct

// Admin Pages
import Dashboard from "./Admin/pages/Dashboard";
import Users from "./Admin/pages/Users";
import Categories from "./Admin/pages/Categories";
import Courses from "./Admin/pages/Courses";

// User Pages
import Home from "./User/pages/Home";
import UserDashboard from "./User/pages/Dashboard";
import Orders from "./User/pages/Orders";
import Payments from "./User/pages/Payments";
import Planner from "./User/pages/Planner";
import Profile from "./User/pages/Profile";
import Wishlist from "./User/pages/Wishlist";
import UserCourses from "./User/pages/Courses"; // Ensure this import is correct
import Cart from "./User/pages/Cart"; // New Cart page
import Checkout from "./User/pages/Checkout";
import AdminOrders from "./Admin/pages/Orders"; // Admin view of orders
import Progress from "./User/pages/Progress"; // New Progress page
import { CartProvider } from "./context/CartContext";
import CourseDetails from "./User/pages/CourseDetails"; // New Course Details page
import Feedback from "./Admin/pages/Feedback";
function App() {
  return (
    <AuthProvider>
      <CartProvider>
      <BrowserRouter>
        <Routes>
          {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Home />} />

{/* Choose User or Admin */}
<Route path="/login" element={<LoginSelection />} />

{/* User Authentication */}
<Route path="/user/login" element={<Login />} />
<Route path="/register" element={<Register />} />

          {/* ================= ADMIN AUTH ================= */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/register" element={<AdminRegister />} />

          {/* ================= ADMIN PANEL ================= */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="categories" element={<Categories />} />
            <Route path="courses" element={<Courses />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="feedback" element={<Feedback />} />
          </Route>

          {/* ================= USER DASHBOARD (Nested) ================= */}
          {/* We use a parent route to wrap all user pages in the UserLayout.
              The sidebar links (e.g., "/orders") will now render inside the layout.
          */}
          <Route
            element={
              <ProtectedRoute role="user">
                <UserLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/checkout" element={<Checkout/>} />
            <Route path="/planner" element={<Planner />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/courses" element={<UserCourses />} />
            <Route path="/cart" element={<Cart />} /> 
            <Route path="/progress" element={<Progress/>} />
            <Route path="/courses/:id" element={<CourseDetails />} />

          </Route>

        </Routes>
      </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;