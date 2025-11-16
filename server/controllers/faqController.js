import FAQ from "../models/FAQ.js";

// Get all FAQs
export const getFAQs = async (req, res) => {
  try {
    const faqs = await FAQ.find().sort({ id: 1 });
    res.json(faqs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get FAQ by ID
export const getFAQById = async (req, res) => {
  try {
    const faq = await FAQ.findById(req.params.id);
    if (!faq) {
      return res.status(404).json({ error: "FAQ не найден" });
    }
    res.json(faq);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create FAQ
export const createFAQ = async (req, res) => {
  try {
    const faq = await FAQ.create(req.body);
    res.status(201).json(faq);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
