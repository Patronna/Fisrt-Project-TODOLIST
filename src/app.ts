// app.js
import express from "express";
import cors from "cors";
import employeRoutes from './features/employe/employe.route';
import todolistRoute from './features/toDoList/todolist.route'

const app = express();
app.use(express.json());
app.use(cors());

app.use('/api/employes', employeRoutes);
app.use('/api/todolist',todolistRoute)
export default app;
