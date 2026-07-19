import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Avatar,
  Stack,
  Divider,
  Container,
  CircularProgress
} from "@mui/material";
import { getProfile, updateProfile } from "../services/userApi";

export default function Profile() {
  const [form, setForm] = useState({
    email: "",
    name: "",
    bio: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      setForm({
        email: res.data.email || "",
        name: res.data.name || "",
        bio: res.data.bio || "",
      });
    } catch (err) {
      console.error("Failed to fetch profile:", err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await updateProfile({
        name: form.name,
        bio: form.bio,
      });
      alert("Profile updated successfully ✅");
    } catch (err) {
      console.error(err);
      alert("Error updating profile ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    // Center the content both horizontally and vertically
    <Box 
      bgcolor="#f8fafc" 
      minHeight="100vh" 
      display="flex" 
      flexDirection="column" 
      justifyContent="center" // This centers it vertically
      py={6}
    >
      <Container maxWidth="sm">
        {/* HEADER AREA */}
        <Box textAlign="center" mb={4}>
          {/* <Avatar 
            sx={{ 
              width: 90, 
              height: 90, 
              margin: 'auto', 
              mb: 2, 
              bgcolor: '#2563eb',
              fontSize: '2rem',
              fontWeight: 800,
              boxShadow: '0 8px 16px -4px rgba(37, 99, 235, 0.3)'
            }}
          >
            {form.name ? form.name[0].toUpperCase() : 'U'}
          </Avatar> */}
          <Typography variant="h4" fontWeight={800} color="#0f172a" textAlign="center" gutterBottom>
            Profile Settings
          </Typography>
          {/* <Typography variant="body1" color="text.secondary">
            Update your photo and personal details.
          </Typography> */}
        </Box>

        <Paper 
          elevation={0} 
          sx={{ 
            p: { xs: 3, md: 5 }, 
            borderRadius: 6, 
            border: '1px solid #e2e8f0',
            boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
            bgcolor: '#ffffff'
          }}
        >
          <Stack spacing={3.5}>
            <Box>
              <Typography variant="h6" fontWeight={700} color="#1e293b" mb={0.5}>
                Personal Information
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                These details will be visible to other members.
              </Typography>
            </Box>

            {/* EMAIL (Read Only) */}
            <TextField
              fullWidth
              variant="filled"
              label="Email Address"
              value={form.email}
              disabled
              InputProps={{ disableUnderline: true, sx: { borderRadius: 3 } }}
            />

            {/* NAME */}
            <TextField
              fullWidth
              variant="filled"
              label="Display Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              InputProps={{ disableUnderline: true, sx: { borderRadius: 3 } }}
            />

            <Divider sx={{ my: 1 }} />

            {/* BIO */}
            <Box>
              <Typography variant="subtitle2" fontWeight={700} color="#475569" mb={1.5}>
                Bio
              </Typography>
              <TextField
                fullWidth
                name="bio"
                multiline
                rows={4}
                value={form.bio}
                onChange={handleChange}
                placeholder="Tell the world about your learning journey..."
                variant="outlined"
                sx={{ 
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    bgcolor: '#fcfcfc'
                  }
                }}
              />
            </Box>

            {/* ACTION BUTTON */}
            <Button
              fullWidth
              variant="contained"
              size="large"
              onClick={handleSave}
              disabled={loading}
              sx={{ 
                py: 1.8, // Slightly taller button
                borderRadius: 3, 
                textTransform: 'none', 
                fontWeight: 700,
                fontSize: '1rem',
                bgcolor: '#1d63ff',
                boxShadow: '0 4px 12px rgba(29, 99, 255, 0.25)',
                '&:hover': { bgcolor: '#1750cc', boxShadow: 'none' }
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Save Changes'}
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}