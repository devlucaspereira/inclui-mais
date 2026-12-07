
/* =========================================
   INCLUI+ | DETALHES DA VAGA
========================================= */

// Identifica os elementos da página
const cabecalhoDetalhes = document.getElementById("detalhes-cabecalho");
const descricaoDetalhes = document.getElementById("detalhes-descricao");
const responsabilidadesDetalhes = document.getElementById("detalhes-responsabilidades");
const requisitosDetalhes = document.getElementById("detalhes-requisitos");
const acessibilidadeDetalhes = document.getElementById("detalhes-acessibilidade");
const informacoesDetalhes = document.getElementById("detalhes-informacoes");
const mensagemVagaNaoEncontrada = document.getElementById("vaga-nao-encontrada");
const botaoInteresse = document.getElementById("btn-interesse-vaga");

// Obtém o ID da vaga presente na URL
const parametrosURL = new URLSearchParams(window.location.search);
const idVaga = Number(parametrosURL.get("id"));

// Localiza a vaga correspondente nos dados
const vagaSelecionada = Array.isArray(vagas)
    ? vagas.find(vaga => vaga.id === idVaga)
    : undefined;


// Protege os textos inseridos no HTML
function escaparHTML(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caractere => {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entidades[caractere];
    });
}


// Formata a data de publicação
function formatarData(data) {
    if (!data) return "Não informada";

    const partes = data.split("-");

    if (partes.length !== 3) return "Não informada";

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}


// Cria listas de informações
function criarLista(itens) {
    if (!Array.isArray(itens) || itens.length === 0) {
        return "<p>Informação não disponível.</p>";
    }

    return `
        <ul class="details-list">
            ${itens.map(item => `
                <li>${escaparHTML(item)}</li>
            `).join("")}
        </ul>
    `;
}


// Carrega as informações da vaga
function carregarDetalhesVaga(vaga) {

    // Cabeçalho
    cabecalhoDetalhes.innerHTML = `
        <span class="job-details-eyebrow">
            OPORTUNIDADE PROFISSIONAL
        </span>

        <h1>${escaparHTML(vaga.cargo)}</h1>

        <p class="job-details-company">
            ${escaparHTML(vaga.empresa)}
            ·
            ${escaparHTML(vaga.area)}
        </p>

        <div class="job-details-tags">
            <span>${escaparHTML(vaga.modalidade)}</span>
            <span>${escaparHTML(vaga.tipoContrato)}</span>
        </div>
    `;


    // Descrição
    descricaoDetalhes.innerHTML = `
        <p>${escaparHTML(vaga.descricao)}</p>
    `;


    // Responsabilidades
    responsabilidadesDetalhes.innerHTML =
        criarLista(vaga.responsabilidades);


    // Requisitos
    requisitosDetalhes.innerHTML =
        criarLista(vaga.requisitos);


    // Recursos de acessibilidade
    if (
        Array.isArray(vaga.recursosAcessibilidade) &&
        vaga.recursosAcessibilidade.length > 0
    ) {

        acessibilidadeDetalhes.innerHTML = `
            <div class="accessibility-resource-list">
                ${vaga.recursosAcessibilidade.map(recurso => `
                    <span class="accessibility-resource-item">
                        <span aria-hidden="true">✓</span>
                        ${escaparHTML(recurso)}
                    </span>
                `).join("")}
            </div>
        `;

    } else {

        acessibilidadeDetalhes.innerHTML = `
            <p>
                Esta oportunidade não possui recursos de acessibilidade
                informados no momento.
            </p>
        `;
    }


    // Informações gerais
    informacoesDetalhes.innerHTML = `
        <div class="job-info-item">
            <span>Salário</span>
            <strong>${escaparHTML(vaga.salario || "Não informado")}</strong>
        </div>

        <div class="job-info-item">
            <span>Modalidade</span>
            <strong>${escaparHTML(vaga.modalidade)}</strong>
        </div>

        <div class="job-info-item">
            <span>Tipo de contrato</span>
            <strong>${escaparHTML(vaga.tipoContrato)}</strong>
        </div>

        <div class="job-info-item">
            <span>Localização</span>
            <strong>${escaparHTML(vaga.localizacao)}</strong>
        </div>

        <div class="job-info-item">
            <span>Publicada em</span>
            <strong>${formatarData(vaga.dataPublicacao)}</strong>
        </div>

        <div class="job-info-item">
            <span>Benefícios</span>
            ${criarLista(vaga.beneficios)}
        </div>
    `;

    // Atualiza o título da aba do navegador
    document.title = `${vaga.cargo} | Inclui+`;
}


// Exibe a mensagem caso a vaga não exista
function exibirVagaNaoEncontrada() {

    document.querySelector(".job-details-hero").hidden = true;
    document.querySelector(".job-details-section").hidden = true;

    mensagemVagaNaoEncontrada.hidden = false;

    botaoInteresse.disabled = true;
}


// Inicialização
if (vagaSelecionada) {

    carregarDetalhesVaga(vagaSelecionada);

} else {

    exibirVagaNaoEncontrada();

}


// =========================================
// BOTÃO DE INTERESSE NA VAGA
// =========================================

botaoInteresse.addEventListener("click", function() {

    if (!vagaSelecionada) return;

    const modal = document.createElement("dialog");

    modal.className = "interest-modal";

    modal.innerHTML = `
        <div class="interest-modal-content">

            <span class="interest-modal-icon" aria-hidden="true">✓</span>

            <h2>Interesse registrado!</h2>

            <p>
                Esta é uma demonstração da Inclui+.
                Seu interesse na vaga de
                <strong>${escaparHTML(vagaSelecionada.cargo)}</strong>
                foi registrado apenas visualmente.
            </p>

            <p>
                Nenhuma candidatura real foi enviada.
            </p>

            <button type="button" class="btn btn-primary" id="fechar-modal-interesse">
                Entendi
            </button>

        </div>
    `;

    document.body.appendChild(modal);

    modal.showModal();

    modal.querySelector("#fechar-modal-interesse")
        .addEventListener("click", function() {
            modal.close();
        });

    modal.addEventListener("close", function() {
        modal.remove();
        botaoInteresse.focus();
    });

});
