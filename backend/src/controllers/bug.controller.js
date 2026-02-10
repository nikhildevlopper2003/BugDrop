const Bug = require("../models/Bug");

/**
 * @desc    Create a new bug
 * @access  Private (authenticated users)
 */
const createBug = async (req, res) => {
  try {
    const {
      title,
      description,
      stepsToReproduce,
      severity,
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        message: "Title and description are required",
      });
    }

    const bug = await Bug.create({
      title,
      description,
      stepsToReproduce,
      severity,
      createdBy: req.user._id, 
    });

    res.status(201).json(bug);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * @desc    Get all bugs
 * @access  Private (authenticated users)
 */
const getBugs = async (req, res) => {
  try {
    const bugs = await Bug.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(bugs);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * @desc    Update a bug
 * @access  Private (owner only)
 */
const updateBug = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);

    // 1️⃣ Bug not found
    if (!bug) {
      return res.status(404).json({ message: "Bug not found" });
    }

    // 2️⃣ Ownership check
    if (bug.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // 3️⃣ Update allowed fields only
    const { title, description, stepsToReproduce, severity, status } = req.body;

    if (title !== undefined) bug.title = title;
    if (description !== undefined) bug.description = description;
    if (stepsToReproduce !== undefined) bug.stepsToReproduce = stepsToReproduce;
    if (severity !== undefined) bug.severity = severity;
    if (status !== undefined) bug.status = status;

    // ❌ createdBy is NEVER touched

    const updatedBug = await bug.save();

    res.status(200).json(updatedBug);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * @desc    Delete a bug
 * @access  Private (owner only)
 */
const deleteBug = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);

    // 1️⃣ Bug not found
    if (!bug) {
      return res.status(404).json({ message: "Bug not found" });
    }

    // 2️⃣ Ownership check
    if (bug.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // 3️⃣ Delete
    await bug.deleteOne();

    res.status(200).json({ message: "Bug deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {
  createBug,
  getBugs,
  updateBug,
  deleteBug,
};
