const MailQuery = require("../models/MailQuery");

const fs = require("fs");
const path = require("path"); 
exports.createSubmission = async (req, res) => {
  try {
    const newQuery = new MailQuery({
      name: req.body.name,
      email: req.body.email,
      message: req.body.message,
      budget: req.body.budget,
      type: req.body.type,
      file: req.file
        ? {
          filename: req.file.filename,
          path: `uploads/emailqueri/${req.file.filename}`,
          mimetype: req.file.mimetype,
          size: req.file.size,
        }
        : null,
    });

    await newQuery.save();

    res.status(201).json({ success: true, message: "Submission saved!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};

exports.getSubmissions = async (req, res) => {
  try {
    const submissions = await MailQuery.find().sort({ createdAt: -1 });

    const updated = submissions.map((item) => {
      const obj = item.toObject();
      if (obj.file?.path) {
        obj.file.url = `${req.protocol}://${req.get("host")}/${obj.file.path.replace(/\\/g, "/")}`;
      }
      return obj;
    });

    res.status(200).json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch submissions" });
  }
};


// controllers/submission.controller.js

exports.deleteSubmission = async (req, res) => {
  try {
    const id = req.params.id;
    const submission = await MailQuery.findById(id);

    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    // ✅ اگر فائل موجود ہو تو لوکل فولڈر سے delete کریں
    if (submission.file && submission.file.filename) {
      const filePath = path.join(__dirname, "..", "uploads", submission.file.filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath); // فائل remove
      }
    }

    // ✅ MongoDB document delete
    await submission.deleteOne(); // document پر call کریں

    res.status(200).json({ message: "Submission and file deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete failed" });
  }
};
