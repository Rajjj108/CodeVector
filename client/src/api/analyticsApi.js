import api from "./axios";

export const getHeatmap = () =>
  api.get("/analytics/heatmap");
