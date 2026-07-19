import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: String,
    platform: String,
    instructor: String, // ✅ REQUIRED
    duration: String,

    type: {
      type: String,
      enum: ["Free", "Paid"],
      default: "Free",
    },

    price: {
      type: Number,
      default: 0,
    },

    description: String,

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },

    image: String,
    link: String,
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);