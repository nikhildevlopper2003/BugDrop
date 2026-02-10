import api from "./axios";

export const fetchBugs = () => api.get("/bugs");
export const createBug = (data) => api.post("/bugs", data);
export const deleteBug = (id) => api.delete(`/bugs/${id}`);
export const updateBug = (id, data) => api.put(`/bugs/${id}`, data);
