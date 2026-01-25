import express from "express";
import cors from "cors";
import { env } from "@/config/env.js";
import router from "@/interfaces/http/router.js";

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(router);

app.get("/", (_req, res) => {
    res.json({ message: `${env.APP_NAME} API is running`, version: "1.0.0" });
});

// Health check 
app.get("/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
});

export default app;