import task from "../model/Task.js";

class taskController{

    static async listarTarefas(req, res) {
        try {
            const tarefas = await task.find();
            res.status(200).json(tarefas);
        } catch(erro) {
            res.status(500).json({ message: `${erro} - Falha na busca` });
        };
    };

    static async criarNovaTarefa(req, res) {
        const tarefaNova = req.body;
        try{
            await task.create(tarefaNova);
            res.status(201).json({ message: "Criado com sucesso." });
        } catch(erro) {
            res.status(500).json({ message: `${erro} - Falha ao criar.` });
        };
    };

    static async atualizarTarefa(req, res) {
        const novoStatus = req.body;
        const id = req.params.id;
        try {
            const statusAtualizado = await task.findByIdAndUpdate(id, novoStatus);
            res.status(200).json({ message: `Status da tarefa atualizado.` });
        } catch(erro) {
            res.status(500).json({ message: `${erro.message} - Falha ao atualizar.` });
        };
    };

    static async deletarTarefa(req, res) {
        const id = req.params.id;
        try {
            await task.findByIdAndDelete(id);
            res.status(200).json({ message: "Deletado com sucesso." })
        } catch(erro) {
            res.status(500).json({ message: `${erro.message} - Falha ao deletar.` });
        };
    };


};

export default taskController;
