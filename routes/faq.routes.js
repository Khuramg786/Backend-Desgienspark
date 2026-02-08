const express = require("express");
const router = express.Router();
const {
  createFaq,
  getFaqs,
  deleteFaq,
} = require("../controllers/faq.controller");

router.post("/submissions", createFaq);
router.get("/submissions", getFaqs);
router.delete("/submissions/:id", deleteFaq);

module.exports = router; // 🔥 YE LINE BOHOT ZAROORI HAI