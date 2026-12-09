const express = require("express");

const{

    listarAlunos,
    cadastrarAlunos,
    alterarAluno,
    excluirAluno

} = require("../controllers/alunosController")

const router = express.Router();

router.get("/", listarAlunos);

router.post("/",cadastrarAlunos);

router.put("/:id", alterarAluno);

router.delete("/:id", excluirAluno);

module.exports = router