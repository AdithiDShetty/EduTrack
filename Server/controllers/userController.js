import User from "../models/User.js";
import Planner from "../models/Planner.js";
import Order from "../models/Order.js"; // ✅ NEW

// ==============================
// ✅ GET ALL USERS (ADMIN)
// ==============================
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    const usersWithProgress = await Promise.all(
      users.map(async (user) => {
        const plannerItems = await Planner.find({ user: user._id });

        const totalCourses = plannerItems.length;

        const avgProgress =
          totalCourses === 0
            ? 0
            : Math.round(
                plannerItems.reduce((acc, item) => {
                  if (item.status === "Completed") return acc + 100;
                  if (item.status === "In Progress") return acc + 60;
                  return acc + 0;
                }, 0) / totalCourses
              );

        return {
          ...user.toObject(),
          totalCourses,
          avgProgress,
        };
      })
    );

    res.json(usersWithProgress);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ==============================
// ✅ DELETE USER
// ==============================
export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json("User deleted");
  } catch (err) {
    res.status(500).json(err.message);
  }
};


// ==============================
// ✅ GET PROFILE
// ==============================
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ==============================
// ✅ UPDATE PROFILE
// ==============================
export const updateProfile = async (req, res) => {
  try {
    const { name, bio } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = name || user.name;
    user.bio = bio || user.bio;

    await user.save();

    res.json(user);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// =====================================
// ✅ GET PURCHASED COURSES (IMPORTANT)
// =====================================
export const getPurchasedCourses = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({
      userId,
      status: "approved",
    }).populate("items.course");

    const purchasedCourseIds = orders.flatMap((order) =>
      order.items.map((item) => item.course._id.toString())
    );

    res.json(purchasedCourseIds);

  } catch (error) {
    console.error("Get Purchased Courses Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};