import api from "./api";

export const analyzeIdentity = (data) => {
  return api.post("/analyze", data);
};