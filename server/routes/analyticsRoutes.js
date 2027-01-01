import express from "express";
import protect from "../middleware/authMiddleware.js";

import { getHeatmap } from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/heatmap", protect, getHeatmap);

export default router;