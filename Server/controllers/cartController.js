import Cart from "../models/Cart.js";

// GET CART
export const getCart = async (req, res) => {
  try {
    const items = await Cart.find({ user: req.user.id }).populate({
      path: "course",
      populate: {
        path: "category",
        model: "Category",
      },
    });

    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD TO CART
export const addToCart = async (req, res) => {
  try {
    const exists = await Cart.findOne({
      user: req.user.id,
      course: req.params.courseId,
    });

    if (exists) return res.json({ message: "Already in cart" });

    const item = await Cart.create({
      user: req.user.id,
      course: req.params.courseId,
    });

    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// REMOVE FROM CART
export const removeFromCart = async (req, res) => {
  try {
    await Cart.findOneAndDelete({
      user: req.user.id,
      course: req.params.courseId,
    });

    res.json({ message: "Removed from cart" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};