import React from "react";
import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";
import UserNavbar from "../User/components/UserNavbar";
import UserSidebar from "../User/components/UserSidebar";

const UserLayout = () => {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      {/* Sidebar */}
      <UserSidebar />

      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        {/* Navbar */}
        <UserNavbar />

        {/* Main Content Area */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            transition: "0.3s",
          }}
        >
          {/* This is where the specific user pages (Dashboard, Orders, etc.) will render */}
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default UserLayout;