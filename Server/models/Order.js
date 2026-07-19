import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    items: [
      {
        course: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Course",
        },
        price: Number,
      },
    ],

    totalAmount: Number,

    paymentMethod: {
      type: String,
      enum: ["card", "upi", "wallet"],
      default: "card",
    },

    // ✅ FIXED STATUS SYSTEM
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);