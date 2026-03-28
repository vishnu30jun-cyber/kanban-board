import Task from "../models/task.js";
import Audit from "../models/Audit.js";
// Create Task
export const createTask = async (req, res) => {
  try {
    const task = await Task.create(req.body);
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Tasks
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ order: 1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Task (with conflict handling)
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { version, status, updatedBy } = req.body;

    const task = await Task.findById(id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    if (task.version !== version) {
      return res.status(409).json({ message: "Conflict detected" });
    }

    const oldStatus = task.status;

    task.status = status;
    task.version += 1;
    task.updatedBy = updatedBy;

    await task.save();

    await Audit.create({
      taskId: id,
      action: "MOVE",
      fromStatus: oldStatus,
      toStatus: status,
      user: updatedBy,
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



export const getAuditLogs = async (req, res) => {
  try {
    const logs = await Audit.find({ taskId: req.params.taskId }).sort({
      timestamp: -1,
    });

    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
