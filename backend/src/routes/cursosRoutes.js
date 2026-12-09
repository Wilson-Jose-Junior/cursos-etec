const express = require("express");

const {
    listarCursos,
    cadastrarCurso,
    alterarCurso,
    excluirCursos
} = require("../controllers/cursosController")

const router = express.Router();

router.get("/", listarCursos);

router.post("/", cadastrarCurso);

router.put("/:id", alterarCurso);

router.delete("/:id", excluirCursos)

module.exports = router;