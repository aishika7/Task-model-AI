
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  text: { type: String, required: true },
  date: { type: Date, default: null },
  priority: { type: String, default: "Normal" },
  raw: { type: String, default: "" },
  done: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.models.Task || mongoose.model("Task", taskSchema);
