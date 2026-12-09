const  express = require("express");

const alunoRoutes = require("./routes/alunosRoutes");

const cursoRoutes = require("./routes/cursosRoutes");

const matriculasRoutes = require("./routes/matriculaRoutes");

const app = express();

const PORT = 3000;

app.use(express.json());

app.use("/api/alunos", alunoRoutes);

app.use("/api/cursos", cursoRoutes);

app.use("/api/matriculas", matriculasRoutes);

app.listen(PORT, () => {
    console.log(`servidor executado em http://localhost:${PORT}`);
});