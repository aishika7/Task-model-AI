import express from "express";
import Task from "../models/Task.js";
import fetch from "node-fetch";

const router = express.Router();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" +
  GEMINI_API_KEY;

router.get("/today", async (req, res) => {
  try {
    // Get start and end of today for filtering
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(start.getDate() + 1);

    // Fetch tasks created today
    const tasks = await Task.find({ createdAt: { $gte: start, $lt: end } }).lean();

    if (!tasks.length) {
      return res.json({ summary: "No tasks for today 🎉", tasks: [] });
    }

    // Build prompt for Gemini
    const prompt = `
Create a friendly and motivational daily digest for the following tasks:
${tasks.map(t => `- ${t.text}`).join("\n")}

Include: a warm greeting, the list of tasks as bullet points, and a short motivational closing line.
    `.trim();

    // Call Gemini API
    const aiRes = await fetch(GEMINI_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: { text: prompt },
        temperature: 0.3,
        maxOutputTokens: 250,
        candidateCount: 1,
        safetySettings: [],
      }),
    });

    const aiData = await aiRes.json();

    const summary =
      aiData?.candidates?.[0]?.content?.text?.trim() ||
      "Summary not processed yet...";

    res.json({ summary, tasks });
  } catch (err) {
    console.error("GET /api/digest/today error:", err);
    res.status(500).json({ summary: "Could not generate digest", tasks: [] });
  }
});

export default router;
