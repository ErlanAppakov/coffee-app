import Catalog from "../models/Catalog.js";

// Get all catalog items
export const getCatalog = async (req, res) => {
  try {
    const catalogs = await Catalog.find().sort({ id: 1 });
    res.json(catalogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get catalog by ID
export const getCatalogById = async (req, res) => {
  try {
    const catalog = await Catalog.findById(req.params.id);
    if (!catalog) {
      return res.status(404).json({ error: "Каталог не найден" });
    }
    res.json(catalog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get catalog by category
export const getCatalogByCategory = async (req, res) => {
  try {
    const catalogs = await Catalog.find({ category: req.params.category });
    res.json(catalogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create catalog item
export const createCatalog = async (req, res) => {
  try {
    const catalog = await Catalog.create(req.body);
    res.status(201).json(catalog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
