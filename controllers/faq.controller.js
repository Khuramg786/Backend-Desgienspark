const Faq = require("../models/Faq.model");

// POST
exports.createFaq = async (req, res) => {
  try {
    const faq = new Faq(req.body);
    await faq.save();

    res.status(201).json({
      success: true,
      submission: faq,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET
exports.getFaqs = async (req, res) => {
  try {
    const faqs = await Faq.find().sort({ createdAt: -1 });
    res.json(faqs);
  } catch {
    res.status(500).json({ success: false });
  }
};

// DELETE
exports.deleteFaq = async (req, res) => {
  try {
    await Faq.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch {
    res.status(500).json({ success: false });
  }
};