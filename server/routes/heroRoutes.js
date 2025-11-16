import express from 'express';
import {
  getHeroContent,
  getHeroById,
  createHero,
} from '../controllers/heroController.js';

const router = express.Router();

router.get('/', getHeroContent);
router.get('/:id', getHeroById);
router.post('/', createHero);

export default router;

