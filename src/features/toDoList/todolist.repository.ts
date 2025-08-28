import { Todolist } from "./todolist.model";
import pool from "../../utils/database";

export class TodolistRepository {
  static async createTodolist(
    title: string,
    description: string,
    statut: "en cours" | "terminé" | "en attente"
  ): Promise<Todolist> {
    const result = await pool.query(
      `INSERT INTO todolist (title, description, statut)
             VALUES ($1, $2, $3)
             RETURNING *;`,
      [title, description, statut]
    );
    return result.rows[0];
  }
  // ...existing code...
  static async getAllTodolists(): Promise<Todolist[]> {
    const result = await pool.query(
      `SELECT * FROM todolist ORDER BY createAt DESC;`
    );
    return result.rows;
  }
  static async updateTodolist(): Promise<Todolist[]> {
    const result = await pool.query(
      `SELECT * FROM todolist ORDER BY createAt DESC;`
    );
    return result.rows;
  
  
  }
  static async deleteTodolist(id: string): Promise<void> {
    await pool.query(`DELETE FROM todolist WHERE id = $1;`, [id]);
  } 
  /*static async getTodolistById(id: string): Promise<Todolist | null> {
    const result = await pool.query(`SELECT * FROM todolist WHERE id = $1;`, [
      id,
    ]);
    return result.rows[0] || null;
  }*/

}
