const mongoose = require("mongoose");

const MailQuerySchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    message: String,
    budget: String,
    type: String,
    file: {
      filename: String,
      path: String,
      mimetype: String,
      size: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("MailQuery", MailQuerySchema);