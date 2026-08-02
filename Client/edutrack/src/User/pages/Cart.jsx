import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  IconButton,
  Chip,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import {
  getCart,
  removeFromCart,
} from "../services/userApi";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const [items, setItems] = useState([]);
const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

const { removeItem } = useCart();
  const fetchCart = async () => {
    try {
      const res = await getCart();
      setItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (courseId) => {
  try {
    await removeFromCart(courseId); // backend

    removeItem(courseId);           // 🔥 instant UI update

    setItems((prev) =>
      prev.filter((item) => item.course._id !== courseId)
    );

  } catch (err) {
    console.error(err);
  }
};

  const subtotal = items.reduce(
    (acc, item) => acc + (item.course.price || 0),
    0
  );

  // EMPTY STATE
  if (items.length === 0) {
    return (
      <Box sx={{ textAlign: "center", mt: 10 }}>
        <ShoppingCartIcon sx={{ fontSize: 70, color: "#cbd5e1" }} />
        <Typography variant="h5" mt={2}>
          Your cart is empty
        </Typography>
        <Typography color="text.secondary">
          Browse paid courses and add them to your cart.
        </Typography>

        <Button variant="contained" sx={{ mt: 3 }} href="/courses">
          Browse Courses
        </Button>
      </Box>
    );
  }

  return (
    <Box p={4}>
      <Typography
                           sx={{
                             fontWeight: 700,
                             fontSize: 40,
                             fontFamily: "serif",
                             letterSpacing: "0.5px",
                           }}
                         >
                           Shopping Cart
                         </Typography> 

      <Typography color="text.secondary" mb={3}>
        {items.length} items in your cart
      </Typography>

      <Grid container spacing={3}>
        
        {/* LEFT */}
        <Grid item xs={12} md={8}>
          {items.map((item) => {
            const course = item.course;

            return (
              <Paper
                key={item._id}
                sx={{
                  p: 2,
                  mb: 2,
                  borderRadius: 3,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  transition: "0.3s",
                  "&:hover": {
                    boxShadow: 6,
                  },
                }}
              >
                {/* LEFT CONTENT */}
                <Box
  sx={{
    display: "flex",
    gap: 2,
    alignItems: "center",
  }}
>
  {/* IMAGE */}
  {course.image ? (
    <Box
      component="img"
      src={
  course.image?.startsWith("http")
    ? course.image
    : `${import.meta.env.VITE_API_URL}/uploads/${course.image}`
}
      alt={course.title}
      sx={{
        width: 90,
        height: 65,
        objectFit: "cover",
        borderRadius: 2,
        boxShadow: 2,
      }}
    />
  ) : (
    <Box
      sx={{
        width: 65,
        height: 65,
        borderRadius: 2,
        background: "#e2e8f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: 18,
        color: "#475569",
      }}
    >
      {course.title?.charAt(0)}
    </Box>
  )}

  {/* DETAILS */}
  <Box sx={{ flex: 1 }}>
    {/* TITLE */}
    <Typography
      sx={{
        fontWeight: 600,
        fontSize: 15,
        lineHeight: 1.3,
        mb: 0.5,
      }}
    >
      {course.title}
    </Typography>

    {/* PLATFORM */}
    <Typography
      sx={{
        fontSize: 12,
        color: "#64748b",
        mb: 1,
      }}
    >
      {course.platform} • {course.duration}h
    </Typography>

    {/* TAGS */}
    <Box sx={{ display: "flex", gap: 1 }}>
      <Chip
        label={course.category?.name || "Category"}
        size="small"
        sx={{
          fontSize: 11,
          height: 22,
          backgroundColor: "#e0f2fe",
          color: "#0369a1",
          fontWeight: 500,
        }}
      />

      {course.price ? (
        <Chip
          label={`$${course.price}`}
          size="small"
          sx={{
            fontSize: 11,
            height: 22,
            backgroundColor: "#dcfce7",
            color: "#15803d",
            fontWeight: 600,
          }}
        />
      ) : (
        <Chip
          label="Free"
          size="small"
          sx={{
            fontSize: 11,
            height: 22,
            backgroundColor: "#dcfce7",
            color: "#15803d",
            fontWeight: 600,
          }}
        />
      )}
    </Box>
  </Box>
</Box>

                {/* RIGHT */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Typography fontWeight={700} fontSize={16}>
                    ${course.price}
                  </Typography>

                  <IconButton
                    color="error"
                    onClick={() => handleDelete(course._id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
              </Paper>
            );
          })}
        </Grid>

        {/* RIGHT SUMMARY */}
    <Grid item xs={12} md={4}>
  <Paper
    sx={{
      p: 3,
      borderRadius: 3,
      boxShadow: 3,
      position: "sticky",
      top: 20,
    }}
  >
    {/* TITLE */}
    <Typography
      variant="h6"
      sx={{ fontWeight: 700, mb: 3 }}
    >
      Order Summary
    </Typography>

    {/* SUBTOTAL */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        mb: 1.5,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        Subtotal
      </Typography>
      <Typography variant="body2" color="text.secondary">
        ${subtotal.toFixed(2)}
      </Typography>
    </Box>

    {/* TAX */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        mb: 2,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        Tax
      </Typography>
      <Typography variant="body2" color="text.secondary">
        $0.00
      </Typography>
    </Box>

    {/* DIVIDER */}
    <Box
      sx={{
        borderTop: "1px solid #e5e7eb",
        mb: 2,
      }}
    />

    {/* TOTAL */}
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        mb: 3,
      }}
    >
      <Typography sx={{ fontWeight: 700 }}>
        Total
      </Typography>
      <Typography sx={{ fontWeight: 700, fontSize: 16 }}>
        ${subtotal.toFixed(2)}
      </Typography>
    </Box>

    {/* BUTTON */}
    <Button
  fullWidth
  variant="contained"
  onClick={() => navigate("/checkout")}
  sx={{
    py: 1.4,
    borderRadius: 2,
    textTransform: "none",
    fontWeight: 600,
  }}
>
  Checkout →
</Button>
  </Paper>
</Grid>


      </Grid>
    </Box>
  );
}