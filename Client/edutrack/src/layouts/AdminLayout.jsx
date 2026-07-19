import { Box } from "@mui/material";
import AdminSidebar from "../Admin/components/AdminSidebar";
import AdminNavbar from "../Admin/components/AdminNavbar";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <Box sx={{ display: "flex" }}>
      
      <AdminSidebar />

      <Box sx={{ flexGrow: 1, background: "#f8fafc", minHeight: "100vh" }}>
        <AdminNavbar />

        <Box sx={{ p: 3 }}>
          <Outlet />
        </Box>
      </Box>

    </Box>
  );
}