export interface Todolist {
  id?: string;
  title: string;
  description?: string;
  statut: "en cours" | "terminé" | "en attente";
  createAt: Date;
  updateAt?: Date;
}
