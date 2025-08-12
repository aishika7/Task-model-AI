"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

  const [tasks, setTasks] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [digest, setDigest] = useState("");
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    try {
      const res = await fetch(`${API}/tasks`);
      const data = await res.json();
      setTasks(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setTasks([]);
    }
  }

  async function handleAdd() {
    if (!input.trim()) return;
    setLoading(true);
    try {
      await fetch(`${API}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input }),
      });
      setInput("");
      await fetchTasks();
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }

  async function handleUpload() {
    const f = file || fileRef.current?.files?.[0];
    if (!f) return alert("Select a file first");
    setLoading(true);
    const fd = new FormData();
    fd.append("file", f);
    try {
      const res = await fetch(`${API}/ocr/upload`, {
        method: "POST",
        body: fd,
      });
      await res.json();
      await fetchTasks();
    } catch (e) {
      console.error(e);
      alert("Upload failed");
    }
    setLoading(false);
  }

  async function handleDigest() {
    setLoading(true);
    setDigest("");
    try {
      const res = await fetch(`${API}/digest/today`);
      console.log("Digest response status:", res.status);
      const data = await res.json();
      console.log("Digest data:", data);
      setDigest(data.summary || "No digest");
    } catch (e) {
      console.error(e);
      setDigest("Could not fetch digest");
    }
    setLoading(false);
  }

  async function handleReset() {
    if (!confirm("Are you sure you want to delete all tasks?")) return;
    setLoading(true);
    try {
      await fetch(`${API}/tasks`, { method: "DELETE" });
      await fetchTasks();
    } catch (e) {
      console.error(e);
      alert("Failed to reset tasks");
    }
    setLoading(false);
  }

  async function handleToggleDone(id: string, newDoneStatus: boolean) {
    setLoading(true);
    try {
      await fetch(`${API}/tasks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: newDoneStatus }),
      });
      await fetchTasks();
    } catch (e) {
      console.error(e);
      alert("Failed to update task status");
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen py-12 px-4 bg-gray-100">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-3xl font-bold text-sky-600">Life Admin Bot</h1>
          <p className="text-sm text-gray-600">
            AI assistant for everyday tasks — fast, simple, effective.
          </p>
        </motion.div>

        <div className="bg-white shadow rounded-lg p-4 mb-6">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Add a task (e.g., Pay rent tomorrow)"
              className="flex-1 border rounded px-3 py-2"
              disabled={loading}
            />
            <button
              onClick={handleAdd}
              className="bg-sky-600 text-white px-4 rounded disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "..." : "Add"}
            </button>
          </div>

          <div className="mt-3 flex gap-2 items-center">
            <input
              ref={fileRef}
              type="file"
              onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
              className="text-sm"
              disabled={loading}
            />
            <button
              onClick={handleUpload}
              className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Processing..." : "Upload Bill"}
            </button>
            <button
              onClick={handleDigest}
              className="ml-auto bg-purple-600 text-white px-4 py-2 rounded disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "..." : "Daily Digest"}
            </button>
          </div>
        </div>

        {digest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white p-4 rounded-lg shadow mb-6"
          >
            <h3 className="font-semibold mb-2">Daily Digest</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{digest}</p>
          </motion.div>
        )}

        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold mb-3">Tasks</h3>
          <div className="space-y-3">
            <AnimatePresence>
              {tasks.map((t) => (
                <motion.div
                  key={t._id}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="p-3 border rounded flex items-center gap-3"
                >
                  <input
                    type="checkbox"
                    checked={t.done || false}
                    onChange={() => handleToggleDone(t._id, !t.done)}
                    className="w-5 h-5 text-sky-600 rounded border-gray-300 cursor-pointer"
                  />
                  <div className="flex flex-col flex-1 cursor-pointer select-none">
                    <div className={`font-medium text-gray-800 ${t.done ? "line-through text-gray-400" : ""}`}>
                      {t.text}
                    </div>
                    <div className="text-xs text-gray-500">
                      {t.priority || "Normal"} •{" "}
                      {t.date
                        ? new Date(t.date).toLocaleString()
                        : t.createdAt
                          ? new Date(t.createdAt).toLocaleString()
                          : "No date"}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div>
          <button
            onClick={handleReset}
            className="bg-red-600 text-white px-4 py-2 rounded disabled:opacity-50"
            disabled={loading}
          >
            {loading ? "..." : "Reset All"}
          </button>
        </div>

        <footer className="text-center text-xs text-gray-400 mt-6">Aishika</footer>
      </div>
    </main>
  );
}
