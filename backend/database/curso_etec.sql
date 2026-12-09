CREATE DATABASE IF NOT EXISTS curso_etec;

USE curso_etec;

CREATE TABLE IF NOT EXISTS cursos (
    id INT NOT NULL AUTO_INCREMENT,
    turno VARCHAR(50) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS alunos (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    matricula VARCHAR(50) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE IF NOT EXISTS matriculas (
    id INT NOT NULL AUTO_INCREMENT,
    aluno_id INT NOT NULL,
    curso_id INT NOT NULL,
    PRIMARY KEY (id),
    CONSTRAINT fk_matriculas_aluno
        FOREIGN KEY (aluno_id) REFERENCES alunos(id),
    CONSTRAINT fk_matriculas_curso
        FOREIGN KEY (curso_id) REFERENCES cursos(id),
    CONSTRAINT uq_aluno_curso UNIQUE (aluno_id, curso_id)
);
