import { Router } from "express";
import { TodolistController } from "./todolist.controller";

const router = Router();

router.post("/create", TodolistController.createTodolist);
router.get("/get", TodolistController.getAllTodolists);

export default router;
