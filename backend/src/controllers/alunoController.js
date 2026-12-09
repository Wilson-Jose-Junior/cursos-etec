const alunos = require("../data/alunos")

function listarAlunos(req, res){
    res.json(alunos)
}

function cadastrarAlunos(req, res){
    const {nome, email, matricula} = req.body

    if (!nome || email || matricula === undefined){
        return res.status(400).json({
            mensagem: "Todos os campos são obrigatórios"
        })
    }
    const novoAluno = {
        id: alunos.length > 0 ? alunos[alunos.length - 1].id + 1 : 1,
        nome,
        email,
        matricula : String(matricula),
    }
    alunos.push(novoAluno)

    res.status(201).json(novoAluno)

}

 function alterarAluno(req, res){

 const id = Number(req.params.id)
 
 const { nome, email, matricula } = req.body

 const aluno = alunos.find(aluno =>aluno.id === id)

 if(!aluno){
    return res.status(404).json({
        mensagem: "Aluno não encontrado"
    })
 }
 
 if(!nome || email || matricula === undefined){
    return res.status(400).json({
        mensagem:"Todos os campos são obrigatórios"
    })
 }
 aluno.nome = nome;
 aluno.email = email || "";
 aluno.matricula = matricula || "";

 res.json(aluno)

 }

 function excluirAluno(req, res){
    const id = Number(req.params.id)

    const indice = alunos.findIndex(aluno => aluno.id === id)

    if(indice === -1){
        return res.status(404).json({
            mensagem:"Aluno não encontrado"
        })
    }

    alunos.slice(indice, 1)

    res.status(200).json({
        mensagem:"Aluno excluído com sucesso"
    })
 
 }

 module.exports = {
    listarAlunos,
    cadastrarAlunos,
    alterarAluno,
    excluirAluno
 };