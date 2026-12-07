
/* =========================================
   INCLUI+ | RENDERIZAÇÃO DAS VAGAS
   ========================================= */

// Elementos da página
const listaVagas = document.getElementById("lista-vagas");
const contadorVagas = document.getElementById("contador-vagas");
const mensagemSemVagas = document.getElementById("sem-vagas");

// Cria as iniciais do nome da empresa
function obterIniciais(nome) {
    return nome
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(palavra => palavra.charAt(0).toUpperCase())
        .join("");
}

// Cria o HTML de um card
function criarCardVaga(vaga) {

    const recursos = vaga.recursosAcessibilidade || [];

    const recursosVisiveis = recursos.slice(0, 3);

    const quantidadeRestante = recursos.length - recursosVisiveis.length;

    const recursosHTML = recursosVisiveis
        .map(recurso => `<span class="job-resource">${recurso}</span>`)
        .join("");

    const indicadorRecursos = quantidadeRestante > 0
        ? `<span class="job-resource job-resource-more">+${quantidadeRestante} recursos</span>`
        : "";

    const salarioHTML = vaga.salario
        ? `<p class="job-salary">${vaga.salario}</p>`
        : "";

    return `
        <article class="job-card card card-hover">

            <div class="job-card-header">

                <div class="job-company-initials" aria-hidden="true">
                    ${obterIniciais(vaga.empresa)}
                </div>

                <span class="job-modality">
                    ${vaga.modalidade}
                </span>

            </div>

            <div class="job-card-content">

                <p class="job-company">
                    ${vaga.empresa}
                </p>

                <h3 class="job-title">
                    ${vaga.cargo}
                </h3>

                <div class="job-information">

                    <span>
                        📍 ${vaga.localizacao}
                    </span>

                    <span>
                        ${vaga.tipoContrato}
                    </span>

                </div>

                ${salarioHTML}

                <div class="job-resources">

                    <p>Recursos de acessibilidade</p>

                    <div class="job-resource-list">
                        ${recursosHTML}
                        ${indicadorRecursos}
                    </div>

                </div>
a
            </div>

            <div class="job-card-footer">

                <button
                    type="button"
                    class="btn btn-secondary btn-detalhes-vaga"
                    data-vaga-id="${vaga.id}"
                >
                    Ver detalhes da vaga
                </button>

            </div>

        </article>
    `;
}


// Exibe as vagas na página

function renderizarVagas(lista) {

    // Obtém a opção de ordenação selecionada
    const ordenacao = document.getElementById("ordenacao-vagas").value;

    // Cria uma cópia da lista para não alterar os dados originais
    let vagasOrdenadas = [...lista];

    // Ordena conforme a opção escolhida
    if (ordenacao === "recentes") {

        vagasOrdenadas.sort((a, b) =>
            new Date(b.dataPublicacao) - new Date(a.dataPublicacao)
        );

    } else if (ordenacao === "antigas") {

        vagasOrdenadas.sort((a, b) =>
            new Date(a.dataPublicacao) - new Date(b.dataPublicacao)
        );

    } else if (ordenacao === "az") {

        vagasOrdenadas.sort((a, b) =>
            a.cargo.localeCompare(b.cargo, "pt-BR")
        );

    }

    listaVagas.innerHTML = "";

    contadorVagas.textContent =
        `${vagasOrdenadas.length} ${vagasOrdenadas.length === 1 ? "oportunidade encontrada" : "oportunidades encontradas"}`;

    if (vagasOrdenadas.length === 0) {

        mensagemSemVagas.hidden = false;

        return;
    }

    mensagemSemVagas.hidden = true;

    listaVagas.innerHTML = vagasOrdenadas
        .map(vaga => criarCardVaga(vaga))
        .join("");
}



// Inicialização da página
if (typeof vagas !== "undefined") {

    renderizarVagas(vagas);

} else {

    contadorVagas.textContent = "Não foi possível carregar as oportunidades.";

    mensagemSemVagas.hidden = false;
}


// =========================================
// INCLUI+ | BUSCA E FILTRO POR ÁREA
// =========================================

// Elementos da busca
const campoBusca = document.getElementById("busca-vagas");
const botaoBuscar = document.getElementById("btn-buscar");

// Normaliza o texto para facilitar a pesquisa
function normalizarTexto(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

// Aplica a busca e os filtros selecionados





function aplicarFiltros() {
    const termo = normalizarTexto(campoBusca.value);

    // Áreas selecionadas
    const areasSelecionadas = Array.from(
        document.querySelectorAll('input[name="area"]:checked')
    ).map(input => input.value);

    // Modalidades selecionadas
    const modalidadesSelecionadas = Array.from(
        document.querySelectorAll('input[name="modalidade"]:checked')
    ).map(input => input.value);

    // Tipos de contrato selecionados
    const contratosSelecionados = Array.from(
        document.querySelectorAll('input[name="contrato"]:checked')
    ).map(input => input.value);

    // Recursos de acessibilidade selecionados
    const recursosSelecionados = Array.from(
        document.querySelectorAll('input[name="acessibilidade"]:checked')
    ).map(input => input.value);

    // Recursos relacionados à estrutura física
    const recursosFisicos = [
        "Acesso físico",
        "Banheiro adaptado",
        "Mobiliário acessível"
    ];

    let resultado = vagas.filter(vaga => {

        // Conteúdo pesquisável
        const conteudoVaga = normalizarTexto([
            vaga.cargo,
            vaga.empresa,
            vaga.area,
            vaga.descricao,
            vaga.modalidade,
            vaga.tipoContrato,
            vaga.localizacao
        ].join(" "));

        const correspondeBusca =
            termo === "" || conteudoVaga.includes(termo);

        const correspondeArea =
            areasSelecionadas.length === 0 ||
            areasSelecionadas.includes(vaga.area);

        const correspondeModalidade =
            modalidadesSelecionadas.length === 0 ||
            modalidadesSelecionadas.includes(vaga.modalidade);

        const correspondeContrato =
            contratosSelecionados.length === 0 ||
            contratosSelecionados.includes(vaga.tipoContrato);

        // Recursos que se aplicam à modalidade da vaga
        const recursosAplicaveis = vaga.modalidade === "Remota"
            ? recursosSelecionados.filter(
                recurso => !recursosFisicos.includes(recurso)
            )
            : recursosSelecionados;

        // Verifica se a vaga oferece pelo menos um recurso aplicável
        const recursosDaVaga = vaga.recursosAcessibilidade || [];

        const correspondeAcessibilidade =
            recursosSelecionados.length === 0 ||
            (
                recursosAplicaveis.length > 0 &&
                recursosAplicaveis.some(recurso =>
                    recursosDaVaga.includes(recurso)
                )
            );

        return correspondeBusca &&
               correspondeArea &&
               correspondeModalidade &&
               correspondeContrato &&
               correspondeAcessibilidade;
    });

    renderizarVagas(resultado);
}







// Botão de busca
botaoBuscar.addEventListener("click", aplicarFiltros);


// Permite pesquisar pressionando Enter
campoBusca.addEventListener("keydown", function(evento) {
    if (evento.key === "Enter") {
        aplicarFiltros();
    }
});

// Atualiza ao selecionar ou desmarcar uma área
document.querySelectorAll('input[name="area"]').forEach(input => {
    input.addEventListener("change", aplicarFiltros);
});

// Atualiza ao selecionar ou desmarcar uma modalidade
document.querySelectorAll('input[name="modalidade"]').forEach(input => {
    input.addEventListener("change", aplicarFiltros);
});

// Atualiza ao selecionar ou desmarcar um tipo de contrato
document.querySelectorAll('input[name="contrato"]').forEach(input => {
    input.addEventListener("change", aplicarFiltros);
});

// Atualiza ao selecionar ou desmarcar recursos de acessibilidade
document.querySelectorAll('input[name="acessibilidade"]').forEach(input => {
    input.addEventListener("change", aplicarFiltros);
});

// Atualiza a ordenação das vagas
const seletorOrdenacao = document.getElementById("ordenacao-vagas");

seletorOrdenacao.addEventListener("change", aplicarFiltros);


// Limpa os filtros sem apagar o texto da pesquisa
const botaoLimparFiltros = document.getElementById("btn-limpar-filtros");

botaoLimparFiltros.addEventListener("click", function() {

    // Desmarca todas as opções de filtros
    document.querySelectorAll('.jobs-filters input[type="checkbox"]').forEach(input => {
        input.checked = false;
    });

    // Mantém o texto digitado na busca
    aplicarFiltros();
});



// =========================================
// INCLUI+ | PAINEL DE FILTROS MOBILE
// =========================================

const botaoToggleFiltros = document.getElementById("btn-toggle-filtros");
const conteudoFiltros = document.getElementById("conteudo-filtros");

botaoToggleFiltros.addEventListener("click", function() {

    const estaAberto = conteudoFiltros.classList.toggle("filters-open");

    botaoToggleFiltros.setAttribute("aria-expanded", estaAberto);

    botaoToggleFiltros.querySelector("span").textContent =
        estaAberto ? "Ocultar filtros" : "Mostrar filtros";

    botaoToggleFiltros.querySelector(".toggle-icon").textContent =
        estaAberto ? "−" : "+";

});


/* =========================================
   INCLUI+ | JANELA DE DETALHES DA VAGA
========================================= */

const janelaDetalhes = document.getElementById("job-details-overlay");
const conteudoJanela = document.getElementById("modal-detalhes-conteudo");
const botaoFecharDetalhes = document.getElementById("btn-fechar-detalhes");

let botaoAnterior = null;


// Protege os textos inseridos no HTML
function escaparTextoDetalhes(texto) {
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


// Cria listas de informações
function criarListaDetalhes(itens) {
    if (!Array.isArray(itens) || itens.length === 0) {
        return "<p>Informação não disponível.</p>";
    }

    return `
        <ul class="details-list">
            ${itens.map(item => `
                <li>${escaparTextoDetalhes(item)}</li>
            `).join("")}
        </ul>
    `;
}


// Formata a data
function formatarDataDetalhes(data) {
    if (!data) return "Não informada";

    const partes = data.split("-");

    if (partes.length !== 3) return "Não informada";

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}


// Abre a janela com os dados da vaga
function abrirDetalhesVaga(id) {

    const vaga = vagas.find(item => item.id === Number(id));

    if (!vaga) return;

    botaoAnterior = document.activeElement;

    const recursos = Array.isArray(vaga.recursosAcessibilidade)
        ? vaga.recursosAcessibilidade
        : [];

    conteudoJanela.innerHTML = `

        <span class="job-details-eyebrow">
            OPORTUNIDADE PROFISSIONAL
        </span>

        <h2 id="modal-vaga-titulo">
            ${escaparTextoDetalhes(vaga.cargo)}
        </h2>

        <p class="job-details-company">
            ${escaparTextoDetalhes(vaga.empresa)}
            · ${escaparTextoDetalhes(vaga.area)}
        </p>

        <div class="job-details-tags">
            <span>${escaparTextoDetalhes(vaga.modalidade)}</span>
            <span>${escaparTextoDetalhes(vaga.tipoContrato)}</span>
        </div>

        <section class="details-card">
            <h3>Sobre a oportunidade</h3>
            <p>${escaparTextoDetalhes(vaga.descricao)}</p>
        </section>

        <section class="details-card">
            <h3>Responsabilidades</h3>
            ${criarListaDetalhes(vaga.responsabilidades)}
        </section>

        <section class="details-card">
            <h3>Requisitos</h3>
            ${criarListaDetalhes(vaga.requisitos)}
        </section>

        <section class="details-card accessibility-details">
            <h3>Recursos de acessibilidade</h3>

            ${
                recursos.length > 0
                ? `
                    <div class="accessibility-resource-list">
                        ${recursos.map(recurso => `
                            <span class="accessibility-resource-item">
                                <span aria-hidden="true">✓</span>
                                ${escaparTextoDetalhes(recurso)}
                            </span>
                        `).join("")}
                    </div>
                `
                : "<p>Nenhum recurso de acessibilidade informado.</p>"
            }
        </section>

        <section class="details-card">
            <h3>Informações da vaga</h3>

            <div class="job-info-item">
                <span>Salário</span>
                <strong>${escaparTextoDetalhes(vaga.salario || "Não informado")}</strong>
            </div>

            <div class="job-info-item">
                <span>Localização</span>
                <strong>${escaparTextoDetalhes(vaga.localizacao)}</strong>
            </div>

            <div class="job-info-item">
                <span>Publicada em</span>
                <strong>${formatarDataDetalhes(vaga.dataPublicacao)}</strong>
            </div>

            <h3>Benefícios</h3>
            ${criarListaDetalhes(vaga.beneficios)}
        </section>

        <div class="details-interest-area">

            <button
                type="button"
                class="btn btn-primary interest-button"
                id="btn-interesse-modal"
            >
                Tenho interesse nesta vaga
            </button>

            <p id="mensagem-interesse" role="status" aria-live="polite"></p>

        </div>
    `;

    janelaDetalhes.hidden = false;
    document.body.style.overflow = "hidden";

    botaoFecharDetalhes.focus();
}


// Fecha a janela
function fecharDetalhesVaga() {

    if (janelaDetalhes.hidden) return;

    janelaDetalhes.hidden = true;
    document.body.style.overflow = "";

    conteudoJanela.innerHTML = "";

    if (botaoAnterior) {
        botaoAnterior.focus();
    }
}


// Abre os detalhes ao clicar em um card
listaVagas.addEventListener("click", function(evento) {

    const botao = evento.target.closest(".btn-detalhes-vaga");

    if (!botao) return;

    abrirDetalhesVaga(botao.dataset.vagaId);
});


// Fecha pelo botão X
botaoFecharDetalhes.addEventListener("click", fecharDetalhesVaga);


// Fecha ao clicar no fundo escuro
janelaDetalhes.addEventListener("click", function(evento) {

    if (evento.target === janelaDetalhes) {
        fecharDetalhesVaga();
    }

});


// Fecha com a tecla Esc
document.addEventListener("keydown", function(evento) {

    if (evento.key === "Escape" && !janelaDetalhes.hidden) {
        fecharDetalhesVaga();
    }

});


// Confirmação demonstrativa de interesse
conteudoJanela.addEventListener("click", function(evento) {

    if (evento.target.id !== "btn-interesse-modal") return;

    const mensagem = document.getElementById("mensagem-interesse");

    mensagem.textContent =
        "Seu interesse foi registrado nesta demonstração. Nenhuma candidatura real foi enviada.";

    evento.target.textContent = "Interesse registrado!";
    evento.target.disabled = true;

});
