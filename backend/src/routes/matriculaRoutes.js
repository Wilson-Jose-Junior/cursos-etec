const express = require("express");

const {
    listarMatriculas,
    cadastrarMatricula
} = require("../controllers/matriculasController");

const router = express.Router();

router.get("/", listarMatriculas);

router.post("/", cadastrarMatricula);

module.exports = router;