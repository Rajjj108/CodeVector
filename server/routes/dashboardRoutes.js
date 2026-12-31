import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getDashboardSummary,
  getTodaysFocus,
  getDsaData,
  getActivityData,
} from "../controllers/dashboardController.js";

const router = express.Router();

router.get("/summary",     protect, getDashboardSummary);
router.get("/focus",       protect, getTodaysFocus);
router.get("/dsa",         protect, getDsaData);
router.get("/activity",    protect, getActivityData);

export default router;