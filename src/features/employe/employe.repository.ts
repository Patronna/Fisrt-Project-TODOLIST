import { Employe } from "./employe.model";
import pool from "../../utils/database";

export class employeRepository {
    static async createEmploye(travailleur: Employe): Promise<Employe> {
     const result= await pool.query(
            `INSERT INTO employes (nom, prenom, poste, sexe)
             VALUES ($1, $2, $3, $4)
             RETURNING nom, prenom, poste, sexe`,
            [
                travailleur.nom,
                travailleur.prenom,
                travailleur.poste,
                travailleur.sexe,
            ]
        )
        return result.rows[0];
    }

    
}