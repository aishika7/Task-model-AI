
import express from "express";
import Task from "../models/Task.js";
import { parseTaskFromText } from "../utils/ai.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }).lean();
    res.json(Array.isArray(tasks) ? tasks : []);
  } catch (err) {
    console.error("GET /api/tasks error:", err);
    res.status(500).json([]);
  }
});

router.post("/", async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: "text required" });
    const parsed = await parseTaskFromText(text);
    const doc = await Task.create({ text: parsed.task, date: parsed.date ? new Date(parsed.date) : null, priority: parsed.priority, raw: text });
    res.json(doc);
  } catch (err) {
    console.error("POST /api/tasks error:", err);
    res.status(500).json({ error: "Could not create task" });
  }
});
router.delete("/", async (req, res) => {
  try {
    await Task.deleteMany({});
    res.status(200).json({ message: "All tasks deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete tasks" });
  }
});
router.patch("/:id", async (req, res) => {
  try {
    const { done } = req.body;
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { done },
      { new: true }
    );
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update task" });
  }
});

export default router;
