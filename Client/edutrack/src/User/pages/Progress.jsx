import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  LinearProgress,
  Stack,
  Container,
  linearProgressClasses,
  styled
} from "@mui/material";
import { getPlanner } from "../services/userApi";

// --- Styled Components for custom UI elements ---

const BorderLinearProgress = styled(LinearProgress)(({ theme, customcolor }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200],
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: customcolor || '#2563eb',
  },
}));

const GlassPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: 20,
  border: '1px solid #e2e8f0',
  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
  }
}));

export default function Progress() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchPlanner();
  }, []);

  const fetchPlanner = async () => {
    try {
      const res = await getPlanner();
      setItems(res.data || []);
    } catch (err) {
      console.error("Failed to fetch planner:", err);
    }
  };

  const completed = items.filter(i => i.status === "Completed").length;
  const ongoing = items.filter(i => i.status === "In Progress").length;
  const notStarted = items.filter(i => i.status === "Not Started").length;
  const total = items.length;
  const overallPercent = total === 0 ? 0 : Math.round((completed / total) * 100);

  const getProgressValue = (status) => {
    if (status === "Completed") return 100;
    if (status === "In Progress") return 60;
    return 0;
  };

  const getStatusColor = (status) => {
    if (status === "Completed") return "#10b981"; // Emerald 500
    if (status === "In Progress") return "#3b82f6"; // Blue 500
    return "#94a3b8"; // Slate 400
  };

  if (items.length === 0) {
    return (
      <Box textAlign="center" py={15} bgcolor="#f8fafc" minHeight="100vh">
        <Typography variant="h5" fontWeight={700} color="#1e293b">
          No learning data found
        </Typography>
        <Typography color="text.secondary" mt={1}>
          Add courses to your study planner to see your progress here.
        </Typography>
      </Box>
    );
  }

  return (
    <Box bgcolor="#f8fafc" minHeight="100vh" py={6}>
      <Container maxWidth="md">
        {/* HEADER SECTION */}
        <Box mb={5}>
          <Typography
                     sx={{
                       fontWeight: 700,
                       fontSize: 48,
                       fontFamily: "serif",
                       letterSpacing: "0.5px",
                     }}
                   >
                  My Progress
                   </Typography>
          <Typography variant="body1" sx={{ color: '#64748b', mt: 1 }}>
            Keep track of your milestones and courses.
          </Typography>
        </Box>

        {/* TOP STATS GRID */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} mb={4}>
          <StatBox label="Completed" value={completed} color="#10b981" />
          <StatBox label="In Progress" value={ongoing} color="#3b82f6" />
          <StatBox label="Pending" value={notStarted} color="#64748b" />
        </Stack>

        {/* OVERALL COMPLETION CARD */}
        <GlassPaper sx={{ mb: 6, bgcolor: '#ffffff' }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-end" mb={2}>
            <Box>
              <Typography variant="h6" fontWeight={700} color="#1e293b">
                Overall Completion
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {completed} out of {total} courses mastered
              </Typography>
            </Box>
            <Typography variant="h4" fontWeight={800} color="#2563eb">
              {overallPercent}%
            </Typography>
          </Stack>
          
          <BorderLinearProgress 
            variant="determinate" 
            value={overallPercent} 
            customcolor="#2563eb"
          />
        </GlassPaper>

        {/* INDIVIDUAL COURSE PROGRESS */}
        <Typography variant="h6" fontWeight={700} mb={3} color="#1e293b">
          Detailed Breakdown
        </Typography>

        <Stack spacing={2.5}>
          {items.map((item) => (
            <Paper
              key={item._id}
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                border: '1px solid #e2e8f0',
                bgcolor: '#ffffff',
                '&:hover': { bgcolor: '#f1f5f9' }
              }}
            >
              <Stack direction="row" justifyContent="space-between" mb={2}>
                <Typography fontWeight={700} color="#334155" sx={{ fontSize: '1.1rem' }}>
                  {item.course?.title}
                </Typography>
                <Typography 
                   variant="caption" 
                   sx={{ 
                     px: 1.5, py: 0.5, borderRadius: 10, 
                     bgcolor: `${getStatusColor(item.status)}20`,
                     color: getStatusColor(item.status),
                     fontWeight: 700,
                     textTransform: 'uppercase'
                   }}
                >
                  {item.status}
                </Typography>
              </Stack>

              <BorderLinearProgress 
                variant="determinate" 
                value={getProgressValue(item.status)} 
                customcolor={getStatusColor(item.status)}
                sx={{ height: 6 }}
              />
            </Paper>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

// ================= STAT BOX COMPONENT =================

const StatBox = ({ label, value, color }) => (
  <Paper
    elevation={0}
    sx={{
      flex: 1,
      p: 3,
      borderRadius: 5,
      bgcolor: '#ffffff',
      border: '1px solid #e2e8f0',
      display: "flex",
      alignItems: "center",
      gap: 2.5,
    }}
  >
    <Box
      sx={{
        width: 48,
        height: 48,
        borderRadius: 3,
        bgcolor: `${color}15`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: color,
        fontSize: '1.2rem',
        fontWeight: 800,
      }}
    >
      {value}
    </Box>

    <Box>
      <Typography variant="h6" fontWeight={800} color="#1e293b" lineHeight={1.2}>
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary" fontWeight={500}>
        {label}
      </Typography>
    </Box>
  </Paper>
);