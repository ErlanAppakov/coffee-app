import express from "express";
import {
  getCatalog,
  getCatalogById,
  getCatalogByCategory,
  createCatalog,
} from "../controllers/catalogController.js";

const router = express.Router();

router.get("/", getCatalog);
router.get("/category/:category", getCatalogByCategory);
router.get("/:id", getCatalogById);
router.post("/", createCatalog);

export default router;
