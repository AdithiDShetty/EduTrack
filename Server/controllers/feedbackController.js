import Feedback from "../models/Feedback.js";

// ✅ GET ALL REVIEWS FOR COURSE
export const getFeedbackByCourse = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({
      course: req.params.courseId,
    })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ ADD FEEDBACK (MULTIPLE ALLOWED)
export const addFeedback = async (req, res) => {
  try {
    const { course, rating, comment } = req.body;

    const feedback = await Feedback.create({
      user: req.user.id,
      course,
      rating,
      comment,
    });

    const populated = await feedback.populate("user", "name");

    res.json(populated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({ message: "Review not found" });
    }

    // 🔥 IMPORTANT: Check ownership
    if (feedback.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You can delete only your own reviews",
      });
    }

    await feedback.deleteOne();

    res.json({ message: "Review deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllFeedback = async (req, res) => {
  try {
    const { course } = req.query;

    let filter = {};

    // ✅ filter by course if provided
    if (course) {
      filter.course = course;
    }

    const feedbacks = await Feedback.find(filter)
      .populate("user", "name")
      .populate("course", "title")
      .sort({ createdAt: -1 });

    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};