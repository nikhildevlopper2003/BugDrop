const express = require("express");
const {
  createBug,
  getBugs,
  updateBug,
  deleteBug,
} = require("../controllers/bug.controller");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

// 🔒 Protect all bug routes
router.use(protect);

// GET /api/bugs
router.get("/", getBugs);

// POST /api/bugs
router.post("/", createBug);

// PUT /api/bugs/:id
router.put("/:id", updateBug);

// DELETE /api/bugs/:id
router.delete("/:id", deleteBug);

module.exports = router;
