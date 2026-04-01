let alunos = {};

// cadastrar
function cadastrarAluno() {
    let nome = document.getElementById("nomeAluno").value;

    if (!nome) {
        alert("Digite um nome");
        return;
    }

    if (alunos[nome]) {
        alert("Aluno já existe");
    } else {
        alunos[nome] = [];
        alert("Aluno cadastrado");
    }
}

// adicionar nota
function adicionarNota() {
    let nome = document.getElementById("nomeAluno").value;

    if (!alunos[nome]) {
        alert("Aluno não encontrado");
        return;
    }

    let nota = parseFloat(prompt("Digite a nota:"));

    if (isNaN(nota)) {
        alert("Nota inválida");
        return;
    }

    alunos[nome].push(nota);
    alert("Nota adicionada");
}

// remover nota
function removerNota() {
    let nome = document.getElementById("nomeAluno").value;

    if (!alunos[nome]) {
        alert("Aluno não encontrado");
        return;
    }

    let nota = parseFloat(prompt("Nota para remover:"));

    let index = alunos[nome].indexOf(nota);

    if (index === -1) {
        alert("Nota não encontrada");
    } else {
        alunos[nome].splice(index, 1);
        alert("Nota removida");
    }
}