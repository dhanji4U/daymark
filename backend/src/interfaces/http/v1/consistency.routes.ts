import { Router } from "express";
import { consistencyService } from "@/modules/consistency/consistency.service.js";
import { ConsistencyController } from "@/interfaces/http/controllers/consistency.controller.js";

const router = Router();
const controller = new ConsistencyController(consistencyService);

router.get("/", controller.getConsistencyData);

export default router;
