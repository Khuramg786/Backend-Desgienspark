const express = require("express");
const router = express.Router();

router.post("/upload", (req, res) => {
  res.json({ success: true });
});

module.exports = router;   // ✅ YE LINE BOHOT ZAROORI HAI