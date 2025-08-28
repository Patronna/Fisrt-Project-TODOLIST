import { Todolist } from "./todolist.model";
import { TodolistRepository } from "./todolist.repository";

export class TodolistService {
  static async createTodolist(
    title: string,
    description: string,
    statut: "en cours" | "terminé" | "en attente"
  ): Promise<Todolist> {
    return TodolistRepository.createTodolist(title, description, statut);
  }
  static async getAllTodolists() {
    return await TodolistRepository.getAllTodolists();
  }
}
