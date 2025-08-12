import fetch from "node-fetch";
import dotenv from "dotenv";
dotenv.config();

const GEMINI_KEY = process.env.GEMINI_API_KEY;
const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

async function callGeminiModel(modelName, prompt, maxOutputTokens = 256) {
  if (!GEMINI_KEY) {
    console.warn("No GEMINI_API_KEY set; returning fallback.");
    return "";
  }
  try {
    const url = `${BASE_URL}/${modelName}:generateContent?key=${GEMINI_KEY}`;
    const body = {
      temperature: 0.2,
      maxOutputTokens,
      candidateCount: 1,
      safetySettings: [],
      prompt: { text: prompt },
    };
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    // Defensive access to nested fields
    const text =
      data?.candidates?.[0]?.content?.[0]?.text || "";
    return text.toString();
  } catch (err) {
    console.error("callGeminiModel error:", err);
    return "";
  }
}

export async function parseTaskFromText(userText) {
  const prompt =
    "Extract the task name, date (if mentioned), and priority from this text.\n" +
    'Reply ONLY in JSON format like: { "task": "...", "date": "...", "priority": "..." }\n' +
    "Text:\n" +
    userText;

  const out = await callGeminiModel("text-bison-001", prompt, 200);
  try {
    const start = out.indexOf("{");
    const jsonText = start >= 0 ? out.slice(start) : out;
    const parsed = JSON.parse(jsonText);

    return {
      task: parsed.task || userText,
      date: parsed.date || null,
      priority: parsed.priority || "Normal",
    };
  } catch (err) {
    console.warn("parseTaskFromText fallback:", err);
    return { task: userText, date: null, priority: "Normal" };
  }
}

export async function summarizeTasks(tasksArray) {
  const combined = tasksArray.map((t) => t.text).join("\n");
  if (!combined) return "No tasks for today.";
  const prompt =
    "Summarize the following tasks in a friendly 2-3 sentence daily digest:\n" +
    combined;

  const out = await callGeminiModel("text-bison-001", prompt, 250);
  return out || "No summary available.";
}
