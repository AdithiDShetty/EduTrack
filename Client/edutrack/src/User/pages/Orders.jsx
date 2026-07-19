import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Chip,
  Divider,
  Stack,
} from "@mui/material";
import { getOrders } from "../services/userApi";
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const res = await getOrders();
    setOrders(res.data);
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case "approved":
        return { bg: "#f0fdf4", color: "#166534", border: "#22c55e", label: "Approved", sub: "Order approved" };
      case "pending":
        return { bg: "#fffbeb", color: "#92400e", border: "#f59e0b", label: "Pending", sub: "Waiting for admin approval" };
      case "rejected":
        return { bg: "#fef2f2", color: "#991b1b", border: "#ef4444", label: "Rejected", sub: "Order rejected" };
      case "cancelled":
        return { bg: "#f9fafb", color: "#374151", border: "#9ca3af", label: "Cancelled", sub: "Order cancelled" };
      default:
        return { bg: "#f0f9ff", color: "#075985", border: "#0ea5e9", label: status, sub: "" };
    }
  };

  return (
    <Box p={{ xs: 2, md: 4 }} sx={{ maxWidth: 1000, margin: "0 auto" }}>
      <Stack direction="row" alignItems="center" spacing={2} mb={4}>
        <ShoppingBagOutlinedIcon sx={{ fontSize: 32, color: "primary.main" }} />
        <Typography variant="h4" fontWeight={800} color="text.primary">
          My Orders
        </Typography>
      </Stack>

      {orders.length === 0 ? (
        <Paper sx={{ p: 8, textAlign: "center", borderRadius: 4 }}>
          <Typography color="text.secondary">No orders found yet.</Typography>
        </Paper>
      ) : (
        orders.map((order) => {
          const status = getStatusConfig(order.status);
          
          return (
            <Paper
              key={order._id}
              sx={{
                mb: 4,
                borderRadius: 4,
                boxShadow: "0 4px 20px rgba(0,0,0,0.04)",
                border: "1px solid #f1f5f9",
                borderLeft: `6px solid ${status.border}`, // Visual status indicator
                overflow: "hidden",
              }}
            >
              {/* ORDER HEADER */}
              <Box
                sx={{
                  px: 3,
                  py: 2.5,
                  background: "linear-gradient(to right, #ffffff, #f9fafb)",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2
                }}
              >
                <Stack spacing={0.5}>
                  <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
                    Order ID: #{order._id.slice(-8)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Placed on {new Date(order.createdAt).toLocaleDateString('en-US', { 
                        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                    })}
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ textAlign: "right", display: { xs: 'none', sm: 'block' } }}>
                    <Chip
                      label={status.label}
                      size="small"
                      sx={{
                        background: status.bg,
                        color: status.color,
                        fontWeight: 700,
                        px: 1,
                        mb: 0.5
                      }}
                    />
                    <Typography fontSize={11} color="text.secondary">
                      {status.sub}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ pl: 2, borderLeft: "1px solid #e2e8f0" }}>
                     <Typography variant="caption" display="block" color="text.secondary" fontWeight={600}>
                        PAYMENT
                     </Typography>
                     <Typography variant="body2" fontWeight={700} sx={{ textTransform: "uppercase" }}>
                        {order.paymentMethod}
                     </Typography>
                  </Box>
                </Stack>
              </Box>

              <Divider />

              {/* ITEMS LIST */}
              <Box sx={{ px: 3 }}>
                {order.items.map((item, i) => (
                  <Box
                    key={i}
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr auto",
                      alignItems: "center",
                      py: 2.5,
                      borderBottom: i !== order.items.length - 1 ? "1px solid #f1f5f9" : "none",
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle1" fontWeight={700} color="primary.dark">
                        {item.course.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Quantity: 1 • Lifetime Access
                      </Typography>
                    </Box>
                    <Typography variant="h6" fontWeight={700}>
                      ₹{item.price}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* FOOTER */}
              <Box
                sx={{
                  px: 3,
                  py: 2,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  background: "#f8fafc",
                }}
              >
                <Typography variant="body2" color="text.secondary">
                    {order.items.length} {order.items.length === 1 ? 'Item' : 'Items'}
                </Typography>
                <Stack direction="row" spacing={1} alignItems="baseline">
                  <Typography variant="body2" fontWeight={600} color="text.secondary">
                    Total Amount:
                  </Typography>
                  <Typography variant="h5" fontWeight={800} color="primary.main">
                    ₹{order.totalAmount}
                  </Typography>
                </Stack>
              </Box>
            </Paper>
          );
        })
      )}
    </Box>
  );
}