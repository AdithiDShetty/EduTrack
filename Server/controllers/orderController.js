import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Planner from "../models/Planner.js"; // ✅ NEW

// ==============================
// ✅ CREATE ORDER (USER)
// ==============================
export const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1. Get user's cart
    const cart = await Cart.find({ user: userId }).populate("course");

    if (!cart || cart.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // 2. Prepare order items
    const items = cart.map((item) => ({
      course: item.course._id,
      price: item.course.price,
    }));

    // 3. Calculate total amount
    const totalAmount = items.reduce((acc, item) => acc + item.price, 0);

    // 4. Create order
    const order = await Order.create({
      userId,
      items,
      totalAmount,
      paymentMethod: req.body.method || "card",
      status: "pending",
    });

    // 5. Clear cart
    await Cart.deleteMany({ user: userId });

    res.status(201).json(order);

  } catch (error) {
    console.error("Create Order Error:", error);
    res.status(500).json({ message: "Server error while creating order" });
  }
};


// ==============================
// ✅ GET USER ORDERS
// ==============================
export const getOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({ userId })
      .populate("items.course", "title price")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    console.error("Get User Orders Error:", error);
    res.status(500).json({ message: "Server error while fetching orders" });
  }
};


// ==============================
// ✅ GET ALL ORDERS (ADMIN)
// ==============================
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email")
      .populate("items.course", "title price")
      .sort({ createdAt: -1 });

    res.json(orders);

  } catch (error) {
    console.error("Get All Orders Error:", error);
    res.status(500).json({ message: "Server error while fetching all orders" });
  }
};


// ==============================
// ✅ UPDATE ORDER STATUS (ADMIN)
// ==============================
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatuses = ["pending", "approved", "rejected", "cancelled"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    // =======================================
    // ✅ AUTO ADD TO PLANNER WHEN APPROVED
    // =======================================
    if (status === "approved") {
      for (const item of order.items) {
        const exists = await Planner.findOne({
          user: order.userId,
          course: item.course,
        });

        if (!exists) {
          await Planner.create({
            user: order.userId,
            course: item.course,
            status: "Not Started",
          });
        }
      }
    }

    res.json({
      message: "Order status updated successfully",
      order,
    });

  } catch (error) {
    console.error("Update Order Status Error:", error);
    res.status(500).json({ message: "Server error while updating order" });
  }
};