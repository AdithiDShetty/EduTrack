import { useNavigate } from "react-router-dom";
import {
  Box,
  Paper,
  Typography,
  Button,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function LoginSelection() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f8fafc",
        px: 2,
      }}
    >
      <Paper
        elevation={2}
        sx={{
          width: "100%",
          maxWidth: 480,
          p: { xs: 3, sm: 5 },
          borderRadius: 4,
          textAlign: "center",
        }}
      >
        {/* Logo */}
        <Typography sx={{ fontSize: 42, mb: 1 }}>
          🎓
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: "#0f172a",
            mb: 1,
          }}
        >
          Welcome to EduTrack
        </Typography>

        <Typography
          sx={{
            color: "#64748b",
            mb: 4,
          }}
        >
          Select how you would like to log in
        </Typography>

        {/* USER LOGIN */}
        <Button
          fullWidth
          variant="contained"
          size="large"
          startIcon={<PersonIcon />}
          onClick={() => navigate("/user/login")}
          sx={{
            py: 1.5,
            mb: 2,
            borderRadius: 2,
            textTransform: "none",
            fontSize: 16,
            fontWeight: 600,
            background: "#2563eb",
          }}
        >
          Login as User
        </Button>

        {/* ADMIN LOGIN */}
        <Button
          fullWidth
          variant="outlined"
          size="large"
          startIcon={<AdminPanelSettingsOutlinedIcon />}
          onClick={() => navigate("/admin/login")}
          sx={{
            py: 1.5,
            borderRadius: 2,
            textTransform: "none",
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          Login as Admin
        </Button>

        {/* BACK */}
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/")}
          sx={{
            mt: 3,
            textTransform: "none",
            color: "#64748b",
          }}
        >
          Back to Home
        </Button>
      </Paper>
    </Box>
  );
}