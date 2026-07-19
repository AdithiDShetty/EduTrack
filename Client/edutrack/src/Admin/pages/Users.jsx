import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/adminApi";

import {
  Box,
  Typography,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  IconButton,
  LinearProgress,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import InputAdornment from "@mui/material/InputAdornment";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchUsers();
  };
const filteredUsers = users.filter((user) =>
  user.name?.toLowerCase().includes(search.toLowerCase()) ||
  user.email?.toLowerCase().includes(search.toLowerCase())
);
  return (
    <Box sx={{ p: 4, backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <Box mb={4}>
         <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 40,
                        fontFamily: "serif",
                        letterSpacing: "0.5px",
                      }}
                    >
                      Users
                    </Typography>

        <Typography
          variant="body1"
          sx={{ color: "#6b7280", fontSize: "14px" }}
        >
          Monitor learner activity and progress.
        </Typography>
      </Box>

      {/* SEARCH */}
      <TextField
  placeholder="Search users..."
  variant="outlined"
  size="small"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  sx={{
    mb: 4,
    width: 350,
    backgroundColor: "#fff",
    borderRadius: 2,
  }}
  InputProps={{
    startAdornment: (
      <InputAdornment position="start">
        <SearchIcon sx={{ color: "#9ca3af" }} />
      </InputAdornment>
    ),
  }}
/>

      {/* TABLE */}
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 3,
          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        }}
      >
        <Table>
          {/* HEADER */}
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f9fafb" }}>
              <TableCell sx={{ fontWeight: 600, color: "#6b7280" }}>
                USER
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6b7280" }}>
                JOINED
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: 600, color: "#6b7280" }}
              >
                COURSES
              </TableCell>
              <TableCell sx={{ fontWeight: 600, color: "#6b7280" }}>
                PROGRESS
              </TableCell>
              <TableCell
                align="center"
                sx={{ fontWeight: 600, color: "#6b7280" }}
              >
                ACTION
              </TableCell>
            </TableRow>
          </TableHead>

          {/* BODY */}
          <TableBody>
            {filteredUsers.map((user) => {
              const totalCourses = user.totalCourses || 0;
const avgProgress = user.avgProgress || 0;

              return (
                <TableRow
                  key={user._id}
                  hover
                  sx={{
                    "&:hover": { backgroundColor: "#f9fafb" },
                  }}
                >
                  {/* USER */}
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={2}>
                      <Avatar
                        sx={{
                          bgcolor: "#e0f2fe",
                          color: "#0284c7",
                          width: 40,
                          height: 40,
                          fontSize: 16,
                          fontWeight: 600,
                        }}
                      >
                        {user.name?.charAt(0).toUpperCase()}
                      </Avatar>

                      <Box>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            fontSize: "14px",
                            color: "#111827",
                          }}
                        >
                          {user.name}
                        </Typography>

                        <Typography
                          sx={{
                            fontSize: "12px",
                            color: "#6b7280",
                          }}
                        >
                          {user.email}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>

                  {/* JOINED */}
                  <TableCell sx={{ fontSize: "14px", color: "#374151" }}>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </TableCell>

                  {/* COURSES */}
                  <TableCell
                    align="center"
                    sx={{ fontWeight: 500, fontSize: "14px" }}
                  >
                    {totalCourses}
                  </TableCell>

                  {/* PROGRESS */}
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={2}>
                      <LinearProgress
                        variant="determinate"
                        value={avgProgress}
                        sx={{
                          width: "70%",
                          height: 6,
                          borderRadius: 5,
                          backgroundColor: "#e5e7eb",
                          "& .MuiLinearProgress-bar": {
                            backgroundColor: "#3b82f6",
                          },
                        }}
                      />

                      <Typography
                        sx={{
                          fontSize: "13px",
                          color: "#6b7280",
                          minWidth: 35,
                        }}
                      >
                        {avgProgress}%
                      </Typography>
                    </Box>
                  </TableCell>

                  {/* ACTION */}
                  <TableCell align="center">
                    <IconButton
                      onClick={() => handleDelete(user._id)}
                      sx={{
                        color: "#ef4444",
                        "&:hover": {
                          backgroundColor: "#fee2e2",
                        },
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}