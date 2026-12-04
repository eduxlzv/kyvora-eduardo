"use strict";

// Armazenamento dos patrimônios
const patrimonios = [];

// Elementos HTML
const total = document.getElementById("total");
const operantes = document.getElementById("operantes");
const naoOperantes = document.getElementById("nao-operantes");

const pesquisa = document.getElementById("pesquisa");
const filtroStatus = document.getElementById("filtro-status");
const lista = document.getElementById("lista-patrimonios");

const imprimir = document.getElementById("imprimir");

// Atualizar os indicadores
function atualizarRelatorio() {

    total.textContent = patrimonios.length;

    operantes.textContent = patrimonios.filter(
        patrimonio => patrimonio.status === "Operante"
    ).length;

    naoOperantes.textContent = patrimonios.filter(
        patrimonio => patrimonio.status === "Não Operante"
    ).length;

    filtrarPatrimonios();
}

// Filtrar os patrimônios
function filtrarPatrimonios() {

    const texto = pesquisa.value.toLowerCase();
    const status = filtroStatus.value;

    const resultados = patrimonios.filter(patrimonio => {

        const correspondePesquisa =
            patrimonio.codigo.toLowerCase().includes(texto) ||
            patrimonio.nome.toLowerCase().includes(texto);

        const correspondeStatus =
            status === "" || patrimonio.status === status;

        return correspondePesquisa && correspondeStatus;
    });

    lista.replaceChildren();

    if (resultados.length === 0) {

        const linha = document.createElement("tr");
        const coluna = document.createElement("td");

        coluna.colSpan = 4;
        coluna.textContent = "Nenhum patrimônio encontrado.";

        linha.appendChild(coluna);
        lista.appendChild(linha);

        return;
    }

    resultados.forEach(patrimonio => {

        const linha = document.createElement("tr");

        const dados = [
            patrimonio.codigo,
            patrimonio.nome,
            patrimonio.localizacao,
            patrimonio.status
        ];

        dados.forEach(valor => {

            const coluna = document.createElement("td");

            coluna.textContent = valor;

            linha.appendChild(coluna);
        });

        lista.appendChild(linha);
    });
}

// Eventos de pesquisa
pesquisa.addEventListener("input", filtrarPatrimonios);

filtroStatus.addEventListener("change", filtrarPatrimonios);

// Evento de impressão
imprimir.addEventListener("click", function() {
    window.print();
});

// Inicialização
atualizarRelatorio();