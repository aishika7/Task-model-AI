
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import tasksRoutes from "./routes/tasks.js";
import ocrRoutes from "./routes/ocr.js";
import digestRoutes from "./routes/digest.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "5mb" }));

const MONGO = process.env.MONGO_URI || "mongodb+srv://aishi7:QAZwsx123%23%24@cluster0.ivyt244.mongodb.net/AI-Bot?retryWrites=true&w=majority&appName=Cluster0";
mongoose.connect(MONGO)
  .then(()=>console.log("✅ MongoDB connected"))
  .catch(err=>console.error("MongoDB connection error:", err));

app.use("/api/tasks", tasksRoutes);
app.use("/api/ocr", ocrRoutes);
app.use("/api/digest", digestRoutes);

app.get("/", (req, res) => res.json({ status: "ok", msg: "Xiop backend running" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=>console.log(`Server running on ${PORT}`));
