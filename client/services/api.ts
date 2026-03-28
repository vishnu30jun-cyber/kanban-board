import axios from "axios";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_API_URL,
});

export const getTasks = () => API.get("/tasks");

export const createTask = (data: any) => API.post("/tasks", data);

export const updateTask = (id: string, data: any) =>
  API.put(`/tasks/${id}`, data);

export const reorderTasks = (tasks: any[]) =>
  API.put("/tasks/reorder", { tasks });
export const getAuditLogs = (taskId: string) =>
  API.get(`/tasks/audit/${taskId}`);