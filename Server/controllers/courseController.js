import Course from "../models/Course.js";

// CREATE
export const createCourse = async (req, res) => {
  try {
     console.log("FILE:", req.file); 
    console.log("BODY:", req.body);

    const {
      title,
      platform,
      instructor,
      duration,
      type,
      price,
      description,
      category,
      link,
    } = req.body;

const imagePath = req.file ? req.file.path : "";
    const course = await Course.create({
      title,
      platform,
      instructor,
      duration,
      type,
      price: price ? Number(price) : 0, // ✅ FIX
      description,
      category,
      link,
      image: imagePath,
      createdBy: req.user.id,
    });

    res.json(course);
  } catch (err) {
    console.error("CREATE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

// UPDATE
export const updateCourse = async (req, res) => {
  try {
    console.log("===== UPDATE COURSE =====");
    console.log("ID:", req.params.id);
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const {
      title,
      platform,
      instructor,
      duration,
      type,
      price,
      description,
      category,
      link,
    } = req.body;

    const updateData = {
      title,
      platform,
      instructor,
      duration,
      type,
      price: price ? Number(price) : 0,
      description,
      category,
      link,
    };

    if (req.file) {
      updateData.image = req.file.path;
    }

    console.log("UPDATE DATA:", updateData);

    const updated = await Course.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    console.log("UPDATED:", updated);

    res.json(updated);

  } catch (err) {
    console.error("UPDATE ERROR:");
    console.error(err);
    console.error(err.stack);

    res.status(500).json({
      message: err.message,
      stack: err.stack,
    });
  }
};

// GET
export const getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("category");
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
export const deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET SINGLE COURSE
export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate("category");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};