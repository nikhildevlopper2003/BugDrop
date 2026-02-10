const express = require("express");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

// GET /api/users/me
router.get("/me", protect, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});

module.exports = router;
