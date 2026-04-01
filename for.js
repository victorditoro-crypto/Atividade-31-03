function listarAlunos() {
    let resultado = document.getElementById("resultado");

    let texto = "<strong>Lista de Alunos:</strong><br>";

    for (let nome in alunos) {
        texto += "- " + nome + "<br>";
    }

    resultado.innerHTML = texto;
}