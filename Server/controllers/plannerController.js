import Planner from "../models/Planner.js";
import Order from "../models/Order.js"; // ✅ NEW

// ==============================
// ✅ GET PLANNER
// ==============================
export const getPlanner = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1. Get planner items
    let items = await Planner.find({ user: userId })
      .populate({
        path: "course",
        populate: {
          path: "category",
          model: "Category",
        },
      });
      items = items.filter((item) => item.course);

    // 2. Get purchased courses
    const orders = await Order.find({
      userId,
      status: "approved",
    });

    const purchasedCourseIds = orders.flatMap((order) =>
      order.items.map((item) => item.course.toString())
    );

    // 3. Ensure purchased courses exist in planner
    for (const courseId of purchasedCourseIds) {
      const exists = items.find(
  (i) => i.course && i.course._id.toString() === courseId
);

      if (!exists) {
        const newItem = await Planner.create({
          user: userId,
          course: courseId,
          status: "Not Started",
        });

        const populated = await newItem.populate({
          path: "course",
          populate: {
            path: "category",
            model: "Category",
          },
        });

        items.push(populated);
      }
    }

    // 4. Attach isPurchased flag
  const updatedItems = items
  .filter((item) => item.course)
  .map((item) => ({
    ...item.toObject(),
    isPurchased: purchasedCourseIds.includes(
      item.course._id.toString()
    ),
  }));

    res.json(updatedItems);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


// ==============================
// ✅ ADD TO PLANNER
// ==============================
export const addToPlanner = async (req, res) => {
  try {
    const exists = await Planner.findOne({
      user: req.user.id,
      course: req.params.courseId,
    });

    if (exists) {
      return res.json({ message: "Already added" });
    }

    const item = await Planner.create({
      user: req.user.id,
      course: req.params.courseId,
      status: "Not Started",
    });

    res.json(item);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ==============================
// ❌ REMOVE FROM PLANNER (SAFE)
// ==============================
export const removeFromPlanner = async (req, res) => {
  try {
    const userId = req.user.id;
    const courseId = req.params.courseId;

    // 🔒 CHECK IF PURCHASED
    const order = await Order.findOne({
      userId,
      status: "approved",
      "items.course": courseId,
    });

    if (order) {
      return res.status(400).json({
        message: "Cannot remove purchased course",
      });
    }

    await Planner.findOneAndDelete({
      user: userId,
      course: courseId,
    });

    res.json({ message: "Removed from planner" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ==============================
// ✅ UPDATE STATUS
// ==============================
export const updatePlannerStatus = async (req, res) => {
  try {
    const { courseId } = req.params;
    const { status } = req.body;

    const updated = await Planner.findOneAndUpdate(
      {
        user: req.user.id,
        course: courseId,
      },
      { status },
      { new: true }
    );

    res.json(updated);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};