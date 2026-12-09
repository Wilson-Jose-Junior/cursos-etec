 const cursos = require("../data/cursos");

 function listarCursos(req, res){
    res.json(cursos)

 }

 function cadastrarCurso(req, res){
    const {nome, turno} = req.body

    if(!nome || turno){
        return res.status(400).json({
            mensagem:"nome e turno são obrigatórios"
        })
    }
    const novoCurso = {
        id: cursos.length > 0 ? cursos[cursos.length - 1].id + 1 : 1,
        nome, 
        turno
        }
        cursos.push(novoCurso) 

        res.status(201).json(novoCurso)

 }

function alterarCurso(req, res){
    const id = Number(req.params.id)

    const {nome, turno} = req.body

    const curso = cursos.find(curso => curso.id === id)

    if(!curso){
        return res.status(404).json({
            mensagem:"Curso não encontrado"
        })
    }
    if(!nome || turno === undefined){
        return res.status(400).json({
            mensagem:"nome e turno são obrigatórios"
        
        })
    }
    curso.nome = nome;
    curso.turno = turno

    res.json(curso)

}

function excluirCursos(req, res){
    const id = Number(req.params.id)

    const indice = cursos.findIndex(curso => curso.id === id)

    if(indice === -1){
        return res.status(404).json({
            mensagem: "Curso não encontrado"
        })
    }

    cursos.splice(indice, 1)

    res.status(200).json({
        mensagem:"curso excluído com sucesso"
    })

}


module.exports = {
    listarCursos,
    cadastrarCurso,
    alterarCurso,
    excluirCursos
};
    
