import Submission from "../models/Submission.js";

/* ================= HEATMAP ================= */
export const getHeatmap = async (req, res) => {
  try {
    const userId = req.user._id;

    // Fetch all accepted submissions
    const subs = await Submission.find({ userId, status: "Accepted" })
      .sort({ updatedAt: 1 })
      .lean();

    // Group by YYYY-MM-DD
    const heatmapMap = {};
    for (const sub of subs) {
      const d = new Date(sub.updatedAt);
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      const key = `${y}-${m}-${day}`;
      heatmapMap[key] = (heatmapMap[key] || 0) + 1;
    }

    // Convert to array format expected by frontend [{ date, count }]
    const heatmap = Object.entries(heatmapMap).map(([date, count]) => ({
      date,
      count
    }));

    res.json(heatmap);

  } catch (error) {
    console.error("Heatmap Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};