import express from "express";
import taskController from "../controller/taskController.js";

const routes = express.Router();

routes.get("/tasks", taskController.listarTarefas);
routes.post("/tasks", taskController.criarNovaTarefa);
routes.put("/tasks/:id", taskController.atualizarTarefa);
routes.delete("/tasks/:id", taskController.deletarTarefa);

export default routes;
