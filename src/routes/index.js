import express from "express";
import tasks from "./taskRoutes.js";

const routes = (app) => {
    app.get("/", (req, res) => {
        res.send("Gerenciador de To-Do List");
    });

    app.use(express.json(), tasks);
};

export default routes;
