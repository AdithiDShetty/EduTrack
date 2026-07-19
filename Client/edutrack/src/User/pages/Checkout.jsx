import { useEffect, useState } from "react";

import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  TextField,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import {
  getCart,
  createOrder,
} from "../services/userApi";

// QR IMAGE
import qrImage from "../../assets/qr.svg";
export default function Checkout() {
  const [cart, setCart] = useState([]);

  const [method, setMethod] =
    useState("card");

  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  // ================= FETCH CART =================

  const fetchCart = async () => {
    const res = await getCart();

    setCart(res.data);
  };

  // ================= TOTAL =================

  const subtotal = cart.reduce(
    (acc, item) =>
      acc + (item.course.price || 0),
    0
  );

  // ================= PAYMENT =================

  const handlePayment = async () => {
    try {
      await createOrder({
        method,
      });

      navigate("/orders");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box
      p={4}
      sx={{
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      {/* HEADER */}
      <Typography
        sx={{
          fontWeight: 700,
          fontSize: 38,
          fontFamily: "serif",
        }}
      >
        Checkout
      </Typography>

      <Typography
        color="text.secondary"
        mb={3}
      >
        Complete your purchase securely.
      </Typography>

      <Grid container spacing={3}>
        {/* LEFT */}
        <Grid item xs={12} md={8}>
          <Paper
            sx={{
              p: 4,
              borderRadius: 4,
              boxShadow:
                "0 12px 30px rgba(0,0,0,0.08)",
            }}
          >
            {/* HEADER */}
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 3,
              }}
            >
              Payment Method
            </Typography>

            {/* METHODS */}
            <Box
              sx={{
                display: "flex",
                gap: 2,
                mb: 4,
                flexWrap: "wrap",
              }}
            >
              {/* CARD */}
              <Box
                onClick={() =>
                  setMethod("card")
                }
                sx={{
                  flex: 1,
                  minWidth: 180,
                  p: 2,
                  borderRadius: 3,
                  border:
                    method === "card"
                      ? "2px solid #2563eb"
                      : "1px solid #e5e7eb",

                  background:
                    method === "card"
                      ? "#eff6ff"
                      : "#fff",

                  cursor: "pointer",
                  transition: "0.3s",
                }}
              >
                <Typography
                  fontWeight={700}
                >
                 Card
                </Typography>

                <Typography
                  fontSize={12}
                  color="text.secondary"
                >
                  Credit / Debit / ATM
                </Typography>
              </Box>

              {/* UPI */}
              <Box
                onClick={() =>
                  setMethod("upi")
                }
                sx={{
                  flex: 1,
                  minWidth: 180,
                  p: 2,
                  borderRadius: 3,
                  border:
                    method === "upi"
                      ? "2px solid #2563eb"
                      : "1px solid #e5e7eb",

                  background:
                    method === "upi"
                      ? "#eff6ff"
                      : "#fff",

                  cursor: "pointer",
                  transition: "0.3s",
                }}
              >
                <Typography
                  fontWeight={700}
                >
                  UPI
                </Typography>

                <Typography
                  fontSize={12}
                  color="text.secondary"
                >
                  GPay, PhonePe, Paytm
                </Typography>
              </Box>

              {/* COD */}
              <Box
                onClick={() =>
                  setMethod("cod")
                }
                sx={{
                  flex: 1,
                  minWidth: 180,
                  p: 2,
                  borderRadius: 3,
                  border:
                    method === "cod"
                      ? "2px solid #2563eb"
                      : "1px solid #e5e7eb",

                  background:
                    method === "cod"
                      ? "#eff6ff"
                      : "#fff",

                  cursor: "pointer",
                  transition: "0.3s",
                }}
              >
                <Typography
                  fontWeight={700}
                >
                   Cash on Delivery
                </Typography>

                <Typography
                  fontSize={12}
                  color="text.secondary"
                >
                  Pay after delivery
                </Typography>
              </Box>
            </Box>

            {/* CARD FORM */}
            {method === "card" && (
              <Box>
                <TextField
                  fullWidth
                  label="Card Number"
                  placeholder="1234 5678 9012 3456"
                  sx={{ mb: 2 }}
                  InputProps={{
                    sx: {
                      borderRadius: 2,
                      background:
                        "#f9fafb",
                    },
                  }}
                />

                <Box
                  display="flex"
                  gap={2}
                >
                  <TextField
                    label="Expiry"
                    fullWidth
                    placeholder="MM/YY"
                    InputProps={{
                      sx: {
                        borderRadius: 2,
                        background:
                          "#f9fafb",
                      },
                    }}
                  />

                  <TextField
                    label="CVV"
                    fullWidth
                    placeholder="123"
                    InputProps={{
                      sx: {
                        borderRadius: 2,
                        background:
                          "#f9fafb",
                      },
                    }}
                  />
                </Box>
              </Box>
            )}

            {/* UPI SECTION */}
            {method === "upi" && (
              <Box>
                <Typography
                  sx={{
                    mb: 2,
                    fontWeight: 600,
                  }}
                >
                  Scan QR Code to Pay
                </Typography>

                {/* QR IMAGE */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent:
                      "center",

                    mb: 3,
                  }}
                >
                  <img
                    src={qrImage}
                    alt="QR Code"
                    style={{
                      width: 220,
                      height: 220,
                      borderRadius: 16,
                      border:
                        "1px solid #e5e7eb",
                    }}
                  />
                </Box>

                <TextField
                  fullWidth
                  label="UPI ID"
                  placeholder="example@upi"
                  InputProps={{
                    sx: {
                      borderRadius: 2,
                      background:
                        "#f9fafb",
                    },
                  }}
                />
              </Box>
            )}

            {/* COD */}
            {method === "cod" && (
              <Box>
                <Typography
                  sx={{
                    color:
                      "text.secondary",
                    lineHeight: 1.8,
                  }}
                >
                  You can pay in cash
                  when the course/order is
                  confirmed.
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* RIGHT */}
        <Grid item xs={12} md={4}>
          <Paper
            sx={{
              p: 3,
              borderRadius: 4,
              background: "#ffffff",
              boxShadow:
                "0 12px 30px rgba(0,0,0,0.08)",

              position: "sticky",
              top: 20,
            }}
          >
            {/* HEADER */}
            <Typography
              variant="h6"
              sx={{
                fontWeight: 700,
                mb: 2,
              }}
            >
              Order Summary
            </Typography>

            {/* ITEMS */}
            <Box sx={{ mb: 2 }}>
              {cart.map((item) => (
                <Box
                  key={item._id}
                  sx={{
                    display: "flex",
                    justifyContent:
                      "space-between",

                    mb: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: 13,
                      color: "#374151",
                      maxWidth: "70%",
                    }}
                  >
                    {
                      item.course?.title
                    }
                  </Typography>

                  <Typography
                    sx={{
                      fontWeight: 700,
                    }}
                  >
                    ₹
                    {
                      item.course?.price
                    }
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* DIVIDER */}
            <Box
              sx={{
                borderTop:
                  "1px solid #e5e7eb",

                my: 2,
              }}
            />

            {/* TOTAL */}
            <Box
              sx={{
                display: "flex",
                justifyContent:
                  "space-between",

                alignItems: "center",
                mb: 3,
              }}
            >
              <Typography
                sx={{
                  fontWeight: 600,
                }}
              >
                Total
              </Typography>

              <Typography
                sx={{
                  fontWeight: 800,
                  fontSize: 22,
                }}
              >
                ₹
                {subtotal.toFixed(2)}
              </Typography>
            </Box>

            {/* BUTTON */}
            <Button
              fullWidth
              variant="contained"
              onClick={handlePayment}
              sx={{
                py: 1.5,
                borderRadius: 3,
                textTransform: "none",
                fontWeight: 700,
                fontSize: 15,

                background:
                  "linear-gradient(135deg, #2563eb, #1e40af)",

                boxShadow:
                  "0 8px 20px rgba(37,99,235,0.35)",

                "&:hover": {
                  transform:
                    "translateY(-1px)",
                },
              }}
            >
              Pay ₹
              {subtotal.toFixed(2)}
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}