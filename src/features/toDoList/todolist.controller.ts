import { TodolistService } from "./todolist.service";
import { Request, Response } from "express";

export class TodolistController {
  static async createTodolist(req: Request, res: Response) {
    try {
      const { title, description, statut } = req.body;
      const todolist = await TodolistService.createTodolist(
        title,
        description,
        statut
      );
      res.status(201).json({ todolist });
    } catch (error) {
      res.status(500).json({
        error: "Internal Server Error",
        message: error,
      });
    }
  }
  // ...existing code...
  static async getAllTodolists(req: Request, res: Response) {
    try {
      const todolists = await TodolistService.getAllTodolists();
      res.status(200).json({ todolists });
    } catch (error) {
      res.status(500).json({
        error: "Internal Server Error",
        message: error,
      });
    }
  }
}
