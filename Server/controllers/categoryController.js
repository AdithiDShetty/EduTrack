import Category from "../models/Category.js";
import Course from "../models/Course.js";

// ✅ GET ALL CATEGORIES WITH COURSE COUNT
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    const result = await Promise.all(
      categories.map(async (cat) => {
        const count = await Course.countDocuments({
          category: cat._id,
        });

        return {
          _id: cat._id,
          name: cat.name,
          createdAt: cat.createdAt,
          coursesCount: count,
        };
      })
    );

    res.json(result);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// ✅ CREATE CATEGORY
export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    const existing = await Category.findOne({ name });
    if (existing) {
      return res.status(400).json("Category already exists");
    }

    const category = await Category.create({ name });

    res.json(category);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// ✅ UPDATE CATEGORY
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const updated = await Category.findByIdAndUpdate(
      id,
      { name },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

// ✅ DELETE CATEGORY
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    await Category.findByIdAndDelete(id);

    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json(err.message);
  }
};