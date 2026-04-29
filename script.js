function calcularMedia() {
    let n1 = parseFloat(document.getElementById("nota1").value);
    let n2 = parseFloat(document.getElementById("nota2").value);
    let n3 = parseFloat(document.getElementById("nota3").value);

    let resultado = document.getElementById("resultado");

    // Validação
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
        resultado.innerHTML = "❌ Insira todas as notas corretamente!";
        return;
    }

    let media = (n1 + n2 + n3) / 3;

    let status = media >= 7 ? "✅ Aprovado" : "❌ Reprovado";

    // Cálculo da nota necessária (considerando 4 provas)
    let notaNecessaria = (7 * 4) - (n1 + n2 + n3);

    resultado.innerHTML = `
        📊 Média: ${media.toFixed(2)} <br>
        ${status} <br>
        📌 Nota necessária na próxima prova: ${notaNecessaria.toFixed(2)}
    `;
}