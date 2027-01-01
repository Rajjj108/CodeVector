import express from "express";
import protect from "../middleware/authMiddleware.js";
import { runCode } from "../controllers/codeController.js";

const router = express.Router();

router.post("/run", protect, runCode);

export default router;
