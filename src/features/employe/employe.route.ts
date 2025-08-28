import { Router } from "express";
import { EmployeController } from "./employe.controller";

const router = Router();

router.post("/create", EmployeController.createEmployes);

export default router;
