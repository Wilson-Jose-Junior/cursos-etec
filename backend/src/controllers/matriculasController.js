const db = require("../db");

async function listarMatriculas(req, res) {
    try {
        const [matriculas] = await db.query(`
            SELECT
                matriculas.id,
                matriculas.aluno_id,
                matriculas.curso_id,
                alunos.nome AS aluno_nome,
                alunos.matricula AS aluno_matricula,
                alunos.email AS aluno_email
            FROM matriculas
            INNER JOIN alunos
                ON matriculas.aluno_id = alunos.id
            INNER JOIN cursos
                ON matriculas.curso_id = cursos.id
        `);

        res.json(matriculas);

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao listar matrículas"
        });
    }
}

async function cadastrarMatricula(req, res) {
    try {
        const { aluno_id, curso_id } = req.body;

        if (!aluno_id || !curso_id) {
            return res.status(400).json({
                mensagem: "Aluno e curso são obrigatórios"
            });
        }

        // Verifica se o aluno já está matriculado no curso
        const [matriculas] = await db.query(
            "SELECT * FROM matriculas WHERE aluno_id = ? AND curso_id = ?",
            [aluno_id, curso_id]
        );

        if (matriculas.length > 0) {
            return res.status(409).json({
                mensagem: "Este aluno já está matriculado neste curso"
            });
        }

        const [resultado] = await db.query(
            "INSERT INTO matriculas (aluno_id, curso_id) VALUES (?, ?)",
            [aluno_id, curso_id]
        );

        res.status(201).json({
            id: resultado.insertId,
            aluno_id,
            curso_id,
            mensagem: "Matrícula realizada com sucesso"
        });

    } catch (erro) {
        res.status(500).json({
            mensagem: "Erro ao cadastrar matrícula"
        });
    }
}

module.exports = {
    listarMatriculas,
    cadastrarMatricula
};
