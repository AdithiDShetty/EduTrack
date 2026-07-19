import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Box,
  Badge,
} from "@mui/material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

export default function AdminNavbar() {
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
                      Admin Panel
                    </Typography>

        {/* RIGHT */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          
          {/* 🔔 Notification */}
          {/* <IconButton
            sx={{
              background: "#e3f2fd",     // light blue bg
              "&:hover": {
                background: "#bbdefb",
              },
            }}
          >
            <Badge
              badgeContent={1}
              color="primary"
              overlap="circular"
              anchorOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              <NotificationsNoneIcon
                sx={{
                  fontSize: 24,
                  color: "#1976d2",   // blue icon
                }}
              />
            </Badge>
          </IconButton> */}

          {/* 👤 Avatar */}
          <Avatar
            sx={{
              width: 36,
              height: 36,
              fontSize: 14,
              bgcolor: "#e3f2fd",     // light blue bg
              color: "#1976d2",       // blue text
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            A
          </Avatar>

        </Box>
      </Toolbar>
    </AppBar>
  );
}