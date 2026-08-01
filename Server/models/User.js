import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String,
    role: {
  type: String,
  enum: ["user", "admin"],
  default: "user",
},

    enrolledCourses: [
      {
        course: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Course",
        },
        progress: {
          type: Number,
          default: 0,
        },
      },
    ],
    bio: {
  type: String,
  default: "",
}
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;