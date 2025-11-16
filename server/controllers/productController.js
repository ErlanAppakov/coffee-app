import Product from "../models/Product.js";

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.findOne();
    if (!products) {
      return res.json({
        tea: { title: "", buttons: [], products: {} },
        coffee: { title: "", buttons: [], products: {} },
        healthy: { title: "", buttons: [], products: {} },
        vending: { title: "", buttons: [], products: {} },
      });
    }
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get products by category
export const getProductsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.findOne();

    if (!products || !products[category]) {
      return res.status(404).json({ error: "Категория не найдена" });
    }

    res.json(products[category]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create or update products
export const createOrUpdateProducts = async (req, res) => {
  try {
    const products = await Product.findOneAndUpdate({}, req.body, {
      new: true,
      upsert: true,
      runValidators: true,
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
