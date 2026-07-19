import Wishlist from "../models/Wishlist.js";

export const getWishlist = async (req, res) => {
  const items = await Wishlist.find({ user: req.user.id })
    .populate({
      path: "course",
      populate: {
        path: "category",
        model: "Category",
      },
    });

  res.json(items);
};

export const addToWishlist = async (req, res) => {
  const exists = await Wishlist.findOne({
    user: req.user.id,
    course: req.params.courseId,
  });

  if (exists) return res.json({ message: "Already added" });

  const item = await Wishlist.create({
    user: req.user.id,
    course: req.params.courseId,
  });

  res.json(item);
};

export const removeFromWishlist = async (req, res) => {
  await Wishlist.findOneAndDelete({
    user: req.user.id,
    course: req.params.courseId,
  });

  res.json({ message: "Removed" });
};