import { Router } from "express";
import { consistencyController } from "@/modules/consistency/consistency.module.js";

const router = Router();
const controller = consistencyController;

router.get("/", controller.getConsistencyData);

export default router;
