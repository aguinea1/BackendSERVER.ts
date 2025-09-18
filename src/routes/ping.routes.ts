import { Router } from "express";
import { pingController } from "../controllers/ping.controller";

const router = Router();

router.get("/", pingController);
router.post("/", pingController);

export default router;