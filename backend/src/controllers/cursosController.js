const db = require("../db");

async function listarCursos(req, res) {
    try {
        const [cursos] = await db.query("SELECT * FROM cursos");
        res.json(cursos);
    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao listar cursos"
        });
    }
}

async function cadastrarCurso(req, res) {
    try {
        const { nome, turno } = req.body;

        if (!nome || !turno) {
            return res.status(400).json({
                mensagem: "Nome e turno são obrigatórios"
            });
        }

        const [resultado] = await db.query(
            "INSERT INTO cursos (nome, turno) VALUES (?, ?)",
            [nome, turno]
        );

        res.status(201).json({
            id: resultado.insertId,
            nome,
            turno
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao cadastrar curso"
        });
    }
}

async function alterarCurso(req, res) {
    try {
        const id = Number(req.params.id);
        const { nome, turno } = req.body;

        if (!nome || !turno) {
            return res.status(400).json({
                mensagem: "Nome e turno são obrigatórios"
            });
        }

        const [resultado] = await db.query(
            "UPDATE cursos SET nome = ?, turno = ? WHERE id = ?",
            [nome, turno, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Curso não encontrado"
            });
        }

        res.json({
            mensagem: "Curso alterado com sucesso"
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao alterar curso"
        });
    }
}

async function excluirCursos(req, res) {
    try {
        const id = Number(req.params.id);

        const [resultado] = await db.query(
            "DELETE FROM cursos WHERE id = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Curso não encontrado"
            });
        }

        res.json({
            mensagem: "Curso excluído com sucesso"
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao excluir curso"
        });
    }
}

module.exports = {
    listarCursos,
    cadastrarCurso,
    alterarCurso,
    excluirCursos
};
