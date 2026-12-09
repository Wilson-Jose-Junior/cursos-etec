CREATE DATABASE curso_etec;

USE curso_etec;

CREATE TABLE cursos (
    id INT NOT NULL AUTO_INCREMENT,
    turno VARCHAR(50) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE alunos (
    id INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    matricula VARCHAR(50) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE matriculas (
    id INT NOT NULL AUTO_INCREMENT,
    aluno_id INT NOT NULL,
    curso_id INT NOT NULL,
    PRIMARY KEY (id),
    FOREIGN KEY (aluno_id) REFERENCES alunos(id),
    FOREIGN KEY (curso_id) REFERENCES cursos(id),
    UNIQUE (aluno_id, curso_id)
);
