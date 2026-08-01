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
  Button,
  Badge,
} from "@mui/material";


import {
  DashboardOutlined,
  Menu,
  ChevronLeft,
  Logout,
  SchoolOutlined,
  FavoriteBorder,
  CalendarMonth,
  TrendingUp,
  ShoppingCartOutlined,
  ReceiptLong,
  PersonOutlined, // <--- Corrected name here
} from "@mui/icons-material";

import SchoolIcon from "@mui/icons-material/School";
import { NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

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

export default function UserSidebar() {
  const [open, setOpen] = React.useState(true);
  const [logoutDialog, setLogoutDialog] = React.useState(false);
  const navigate = useNavigate();
  const { cartCount } = useCart();

  // Updated items for User flow
  const menuItems = [
    { text: "Dashboard", icon: <DashboardOutlined />, path: "/dashboard" },
    { text: "Courses", icon: <SchoolOutlined />, path: "/courses" },
    { text: "Wishlist", icon: <FavoriteBorder />, path: "/wishlist" },
    { text: "Study Planner", icon: <CalendarMonth />, path: "/planner" },
    { text: "Progress", icon: <TrendingUp />, path: "/progress" },
    {
  text: "Cart",
  icon: (
    <Badge badgeContent={cartCount} color="error">
      <ShoppingCartOutlined />
    </Badge>
  ),
  path: "/cart"
},
    { text: "Orders", icon: <ReceiptLong />, path: "/orders" },
    { text: "Profile", icon: <PersonOutlined />, path: "/profile" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      <DrawerStyled variant="permanent" open={open}>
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
                sx={{ fontWeight: 700, fontSize: 24, fontFamily: "serif" }}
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
                      "&:hover": { backgroundColor: "#f0f4ff" },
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

        <Box sx={{ mt: "auto", mb: 2 }}>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => setLogoutDialog(true)}
              sx={{
                mx: 1,
                borderRadius: 2,
                "&:hover": { backgroundColor: "#fef2f2", color: "#dc2626" },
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

      {/* Logout Dialog */}
      <Dialog
        open={logoutDialog}
        onClose={() => setLogoutDialog(false)}
        maxWidth="xs"
        fullWidth
        slotProps={{ paper: { sx: { borderRadius: 3, p: 3 } } }}
      >
        <Typography variant="h6" sx={{ mb: 2 }}>Confirm Logout</Typography>
        <Typography sx={{ color: "#6b7280", mb: 3 }}>
          Are you sure you want to exit your account?
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
          <Button onClick={() => setLogoutDialog(false)} sx={{ color: "#111" }}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleLogout}
            sx={{ bgcolor: "#ef4444", "&:hover": { bgcolor: "#dc2626" } }}
          >
            Logout
          </Button>
        </Box>
      </Dialog>
    </>
  );
}