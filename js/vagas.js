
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

            </div>

            <div class="job-card-footer">

                <a
                    href="detalhes-vaga.html?id=${vaga.id}"
                    class="btn btn-secondary"
                >
                    Ver detalhes da vaga
                </a>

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
