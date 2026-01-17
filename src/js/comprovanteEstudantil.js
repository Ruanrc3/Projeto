function atualizarDataHoraEmissao() {
    const agora = new Date();

    // hora formatada (08:56:09)
    const horas = agora.toLocaleTimeString("pt-BR");

    // data formatada (12/11/2025)
    const data = agora.toLocaleDateString("pt-BR");

    // Seleciona o elemento que deve receber o texto
    const elemento = document.getElementById("emitidoInfo");

    elemento.innerHTML = `Documento emitido às <strong>${horas}</strong> do dia <strong>${data}</strong>`;
}

// Executa ao carregar a página
window.addEventListener("DOMContentLoaded", atualizarDataHoraEmissao);