import Blog from "../models/Blog.js";

// Get all blog methods
export const getBlogMethods = async (req, res) => {
  try {
    const blog = await Blog.findOne();
    if (!blog) {
      return res.json({ methods: [] });
    }
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get blog method by ID
export const getBlogMethodById = async (req, res) => {
  try {
    const blog = await Blog.findOne();
    if (!blog) {
      return res.status(404).json({ error: "Блог не найден" });
    }

    const method = blog.methods.find((m) => m.id === req.params.id);
    if (!method) {
      return res.status(404).json({ error: "Метод не найден" });
    }

    res.json(method);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create or update blog
export const createOrUpdateBlog = async (req, res) => {
  try {
    const blog = await Blog.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
      runValidators: true,
    });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
