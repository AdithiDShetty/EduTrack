import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  Badge,
  IconButton,
} from "@mui/material";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";

import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function UserNavbar() {
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const [user, setUser] = useState(null);

  // ✅ GET USER FROM LOCAL STORAGE
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  // ✅ GET FIRST LETTER
  const getInitial = () => {
    if (!user?.name) return "U";
    return user.name.charAt(0).toUpperCase();
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: "#fff",
        borderBottom: "1px solid #eee",
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
        color: "#111",
      }}
    >
      <Toolbar
        sx={{
          minHeight: "64px !important",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          px: 3,
        }}
      >
        {/* LEFT */}
        <Typography
          sx={{
            fontWeight: 400,
            fontSize: 20,
            fontFamily: "serif",
            letterSpacing: "0.5px",
          }}
        >
          User Dashboard
        </Typography>

        {/* RIGHT */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          {/* 🛒 CART */}
          <IconButton
            sx={{ color: "#555" }}
            onClick={() => navigate("/cart")}
          >
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>

          {/* 👤 AVATAR */}
          <Avatar
            onClick={() => navigate("/profile")} // ✅ NAVIGATION
            sx={{
              width: 36,
              height: 36,
              fontSize: 14,
              bgcolor: "#1976d2",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {getInitial()}
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}