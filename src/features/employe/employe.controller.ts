import { EmployeService } from "./employe.service";
import { Employe } from "./employe.model";
import { Request, Response } from "express";

export class EmployeController {
  static async createEmployes(req: Request, res: Response) {
    try {
    const { nom, prenom, poste, sexe } = req.body;
    const newEmploye: Employe = await EmployeService.createEmployes(nom, prenom, poste, sexe);
   res.status(201).json({newEmploye});
    } catch (error) {
      res.status(500).json({
         error: "Internal Server Errorrrrr" ,
         message:error
        });
  }
};
}
