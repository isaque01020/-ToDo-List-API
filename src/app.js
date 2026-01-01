import express from "express";
import routes from "./routes/index.js";
import conectaNaDB from "./config/dbConnection.js";

const conexao = await conectaNaDB();

conexao.on("error", () => {
    console.log("Falha na conexão");
});

conexao.once("open", () => {
    console.log("Conexão feita com sucesso.");
});

const app = express();
routes(app);

export default app;
