function gerarBoletim() {
    let resultado = document.getElementById("resultado");
    let texto = "<strong>Boletim:</strong><br>";

    let nomes = Object.keys(alunos);
    let i = 0;

    while (i < nomes.length) {
        let nome = nomes[i];
        let notas = alunos[nome];

        let soma = 0;
        let j = 0;

        while (j < notas.length) {
            soma += notas[j];
            j++;
        }

        let media = notas.length > 0 ? soma / notas.length : 0;

        texto += `<hr>
        ${nome}<br>
        Notas: ${notas.join(", ")}<br>
        Média: ${media.toFixed(2)}<br>
        Status: <span class="${media >= 6 ? 'aprovado' : 'reprovado'}">
        ${media >= 6 ? 'Aprovado' : 'Reprovado'}
        </span><br>`;

        i++;
    }

    resultado.innerHTML = texto;
}

// buscar aluno individual
function buscarAluno() {
    let nome = document.getElementById("nomeAluno").value;
    let resultado = document.getElementById("resultado");

    if (!alunos[nome]) {
        resultado.innerHTML = "Aluno não encontrado";
        return;
    }

    let notas = alunos[nome];
    let soma = 0;
    let i = 0;

    while (i < notas.length) {
        soma += notas[i];
        i++;
    }

    let media = notas.length > 0 ? soma / notas.length : 0;

    resultado.innerHTML = `
        <strong>${nome}</strong><br>
        Notas: ${notas.join(", ")}<br>
        Média: ${media.toFixed(2)}<br>
        Status: <span class="${media >= 6 ? 'aprovado' : 'reprovado'}">
        ${media >= 6 ? 'Aprovado' : 'Reprovado'}
        </span>
    `;
}