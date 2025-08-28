import { Employe } from "./employe.model";
import { employeRepository } from "./employe.repository";

export class EmployeService {
  static async createEmployes(nom:string , prenom:string,poste:string, sexe: string): Promise<Employe> {
  return employeRepository.createEmploye({nom,prenom,poste,sexe});
};
/*static async setEmploye(nom: string, prenom:string, poste:string, sexe: string): Promise<Employe> {
    return employeRepository.setEmploye({ nom: string, prenom:string, poste:string, sexe: string });
  }*/
} 