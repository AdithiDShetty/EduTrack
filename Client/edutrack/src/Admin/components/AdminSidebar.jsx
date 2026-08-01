import * as React from "react";
import { styled } from "@mui/material/styles";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Toolbar,
  Typography,
  Divider,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";

import {
  Dashboard,
  People,
  Category,
  School,
  ShoppingCart,
  //Payment,
  Feedback,
  Logout,
  Menu,
  ChevronLeft,
} from "@mui/icons-material";

import SchoolIcon from "@mui/icons-material/School";
import { NavLink, useNavigate } from "react-router-dom";

const drawerWidth = 240;

const DrawerStyled = styled(Drawer)(({ open }) => ({
  width: open ? drawerWidth : 70,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  "& .MuiDrawer-paper": {
    width: open ? drawerWidth : 70,
    transition: "0.3s",
    overflowX: "hidden",
    borderRight: "1px solid #eee",
    background: "#fff",
  },
}));

export default function AdminSidebar() {
  const [open, setOpen] = React.useState(true);
  const [logoutDialog, setLogoutDialog] = React.useState(false);

  const navigate = useNavigate();

  const menuItems = [
    { text: "Dashboard", icon: <Dashboard />, path: "/admin" },
    { text: "Users", icon: <People />, path: "/admin/users" },
    { text: "Categories", icon: <Category />, path: "/admin/categories" },
    { text: "Courses", icon: <School />, path: "/admin/courses" },
    { text: "Orders", icon: <ShoppingCart />, path: "/admin/orders" },
    // { text: "Payments", icon: <Payment />, path: "/admin/payments" },
    { text: "Feedback", icon: <Feedback />, path: "/admin/feedback" },
  ];

  // 🔥 HANDLE LOGOUT
  const handleLogout = () => {
    // clear auth (adjust based on your setup)
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    // redirect
    navigate("/admin/login");
  };

  return (
    <>
      <DrawerStyled variant="permanent" open={open}>
        {/* HEADER */}
        {/* HEADER */}
        <Toolbar
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: open ? "space-between" : "center",
            px: 2,
          }}
        >
          {/* 🔥 ADDED onClick and cursor: pointer HERE */}
          <Box 
            onClick={() => navigate("/")} 
            sx={{ display: "flex", alignItems: "center", gap: 1.5, cursor: "pointer" }}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                background: "#e3f2fd",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <SchoolIcon sx={{ color: "#1976d2", fontSize: 20 }} />
            </Box>

            {open && (
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: 27,
                  fontFamily: "serif",
                }}
              >
                EduTrack
              </Typography>
            )}
          </Box>

          <IconButton onClick={() => setOpen(!open)}>
            {open ? <ChevronLeft /> : <Menu />}
          </IconButton>
        </Toolbar>

        <Divider />

        {/* MENU */}
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <NavLink
                to={item.path}
                style={{ textDecoration: "none", width: "100%" }}
              >
                {({ isActive }) => (
                  <ListItemButton
                    sx={{
                      mx: 1,
                      my: 0.5,
                      borderRadius: 2,
                      justifyContent: open ? "initial" : "center",
                      backgroundColor: isActive ? "#e3f2fd" : "transparent",
                      color: isActive ? "#1976d2" : "#555",
                      "&:hover": {
                        backgroundColor: "#f0f4ff",
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: open ? 2 : "auto",
                        color: isActive ? "#1976d2" : "#777",
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>

                    {open && <ListItemText primary={item.text} />}
                  </ListItemButton>
                )}
              </NavLink>
            </ListItem>
          ))}
        </List>

        <Divider />

        {/* LOGOUT BUTTON */}
        <Box sx={{ mt: "auto" }}>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => setLogoutDialog(true)}
              sx={{
                mx: 1,
                borderRadius: 2,
                "&:hover": {
                  backgroundColor: "#fef2f2",
                  color: "#dc2626",
                },
              }}
            >
              <ListItemIcon sx={{ color: "#777" }}>
                <Logout />
              </ListItemIcon>

              {open && <ListItemText primary="Logout" />}
            </ListItemButton>
          </ListItem>
        </Box>
      </DrawerStyled>

      {/* 🔥 LOGOUT CONFIRMATION DIALOG */}
      <Dialog
  open={logoutDialog}
  onClose={() => setLogoutDialog(false)}
  maxWidth="xs"
  fullWidth
  slotProps={{
    paper: {
      sx: {
        borderRadius: 3,
        boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        p: 3,
        backgroundColor: "#f9fafb",
      },
    },
  }}
>
  {/* HEADER */}
  <Box
    sx={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      mb: 2,
    }}
  >
    <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
      Confirm Logout
    </Typography>

    <IconButton onClick={() => setLogoutDialog(false)}>
      ✕
    </IconButton>
  </Box>

  {/* CONTENT */}
  <Typography sx={{ fontSize: 14, color: "#6b7280", mb: 3 }}>
    Are you sure you want to logout?
  </Typography>

  {/* ACTIONS */}
  <Box
    sx={{
      display: "flex",
      justifyContent: "flex-end",
      gap: 2,
    }}
  >
    <Button
      onClick={() => setLogoutDialog(false)}
      sx={{
        textTransform: "none",
        borderRadius: 2,
        px: 2,
        backgroundColor: "#f3f4f6",
        color: "#111827",
        "&:hover": {
          backgroundColor: "#e5e7eb",
        },
      }}
    >
      Cancel
    </Button>

    <Button
      variant="contained"
      onClick={handleLogout}
      sx={{
        textTransform: "none",
        borderRadius: 2,
        px: 2.5,
        backgroundColor: "#ef4444",
        "&:hover": {
          backgroundColor: "#dc2626",
        },
      }}
    >
      Logout
    </Button>
  </Box>
</Dialog>
    </>
  );
}