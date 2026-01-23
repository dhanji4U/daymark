import express from "express";
import { env } from "./config/env.js";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
    res.json({ message: `${env.APP_NAME} API is running`, version: "1.0.0" });
});

// Health check 
app.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default app;