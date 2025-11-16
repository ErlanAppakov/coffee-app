import express from "express";
import {
  getFAQs,
  getFAQById,
  createFAQ,
} from "../controllers/faqController.js";

const router = express.Router();

router.get("/", getFAQs);
router.get("/:id", getFAQById);
router.post("/", createFAQ);

export default router;
