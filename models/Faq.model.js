const mongoose = require("mongoose");

const faqSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: "call",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Faq", faqSchema);