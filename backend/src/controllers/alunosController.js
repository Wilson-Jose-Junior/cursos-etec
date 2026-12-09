const db = require("../db");

async function listarAlunos(req, res) {
    try {
        const [alunos] = await db.query("SELECT * FROM alunos");
        res.json(alunos);
    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao listar alunos"
        });
    }
}

async function cadastrarAlunos(req, res) {
    try {
        const { nome, email, matricula } = req.body;

        if (!nome || !email || matricula === undefined || matricula === null || String(matricula).trim() === "") {
            return res.status(400).json({
                mensagem: "Todos os campos são obrigatórios"
            });
        }

        const [resultado] = await db.query(
            "INSERT INTO alunos (nome, email, matricula) VALUES (?, ?, ?)",
            [nome, email, String(matricula)]
        );

        res.status(201).json({
            id: resultado.insertId,
            nome,
            email,
            matricula: String(matricula)
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao cadastrar aluno"
        });
    }
}

async function alterarAluno(req, res) {
    try {
        const id = Number(req.params.id);
        const { nome, email, matricula } = req.body;

        if (!nome || !email || matricula === undefined || matricula === null || String(matricula).trim() === "") {
            return res.status(400).json({
                mensagem: "Todos os campos são obrigatórios"
            });
        }

        const [resultado] = await db.query(
            "UPDATE alunos SET nome = ?, email = ?, matricula = ? WHERE id = ?",
            [nome, email, String(matricula), id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Aluno não encontrado"
            });
        }

        res.json({
            mensagem: "Aluno alterado com sucesso"
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao alterar aluno"
        });
    }
}

async function excluirAluno(req, res) {
    try {
        const id = Number(req.params.id);

        const [resultado] = await db.query(
            "DELETE FROM alunos WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Aluno não encontrado"
            });
        }

        res.json({
            mensagem: "Aluno excluído com sucesso"
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao excluir aluno"
        });
    }
}

module.exports = {
    listarAlunos,
    cadastrarAlunos,
    alterarAluno,
    excluirAluno
};
