import { stat } from "fs";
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
  static async updateTodolists(req: Request, res: Response) {
    try {
      const todolists = await TodolistService.updateTodolist();
      res.status(200).json({ todolists });
    } catch (error) {
      res.status(500).json({
        error: "Internal Server Error",
        message: error,
      });
    }
  }
  static async deleteTodolist(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await TodolistService.deleteTodolist(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({
        error: "Internal Server Error",
        message: error,
      });
    }
  }
    /*static async getTodolistById(req: Request, res: Response) {
      try {     
        const { id } = req.params;
        const todolist = await TodolistService.getTodolistById(id);
        if (todolist) {
          res.status(200).json({ todolist });
        } else {
          res.status(404).json({ error: "Todolist not found" });
        }
      }
  }*/
}
