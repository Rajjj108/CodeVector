import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import progressRoute from "./routes/progress.js";
import path from "path";
import { fileURLToPath } from "url";
import codeRoute from "./routes/code.js";
import submissionRoute from "./routes/submissions.js";
import cookieParser from "cookie-parser";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import metaRoutes from "./routes/metaRoutes.js";
import notesRoutes from "./routes/notesRoutes.js";
import aiRoutes from "./routes/ai.routes.js";





console.log("Server starting...");


/* ===== Fix __dirname ===== */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ===== Load ENV ===== */
dotenv.config({ path: path.join(__dirname, ".env") });

/* ===== Connect DB ===== */
connectDB();

const app = express();

/* ===== Middleware ===== */
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://codevector.onrender.com",
    "https://codevectorweb.vercel.app"
  ],
  methods: ["GET","POST","PUT","DELETE"],
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());


/* ===== Routes ===== */
app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/progress", progressRoute);
app.use("/api/code", codeRoute);
app.use("/api/submissions", submissionRoute);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/meta",   metaRoutes);
app.use("/api/notes",  notesRoutes);
app.use("/api/ai", aiRoutes);



/* ===== Test Route ===== */
app.get("/", (req, res) => {
  res.send("API Running...");
});

/* ===== Server Start ===== */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});