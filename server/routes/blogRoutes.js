import express from "express";
import {
  getBlogMethods,
  getBlogMethodById,
  createOrUpdateBlog,
} from "../controllers/blogController.js";

const router = express.Router();

router.get("/", getBlogMethods);
router.get("/:id", getBlogMethodById);
router.post("/", createOrUpdateBlog);

export default router;
