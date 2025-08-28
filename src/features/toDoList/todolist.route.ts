import { Router } from "express";
import { TodolistController } from "./todolist.controller";


const router = Router();

router.post("/create", TodolistController.createTodolist);
router.get("/todolists", TodolistController.getAllTodolists);
router.put("/update", TodolistController.updateTodolists);
router.delete("/delete", TodolistController.deleteTodolist);
//router.get("/todolist/:id", TodolistController.getTodolistById);

export default router;
