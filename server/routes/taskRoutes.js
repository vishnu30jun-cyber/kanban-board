import express from "express";
import {
  createTask,
  getAuditLogs,
  getTasks,
  updateTask,
} from "../controllers/taskController.js";

const router = express.Router();

router.post("/", createTask);
router.get("/", getTasks);
router.put("/:id", updateTask);
router.get("/audit/:taskId", getAuditLogs);

export default router;
