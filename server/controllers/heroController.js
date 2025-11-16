import Hero from "../models/Hero.js";

// Get all hero content
export const getHeroContent = async (req, res) => {
  try {
    const heroes = await Hero.find().sort({ id: 1 });
    res.json(heroes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get hero by ID
export const getHeroById = async (req, res) => {
  try {
    const hero = await Hero.findOne({ id: req.params.id });
    if (!hero) {
      return res.status(404).json({ error: "Hero не найден" });
    }
    res.json(hero);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create hero
export const createHero = async (req, res) => {
  try {
    const hero = await Hero.create(req.body);
    res.status(201).json(hero);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
