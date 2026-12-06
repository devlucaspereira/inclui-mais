
// =========================================
// INCLUI+ | CONFIGURAÇÕES DE ACESSIBILIDADE
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    const chaveArmazenamento = "incluim-acessibilidade";

    const botaoAumentar = document.getElementById("increase-font");
    const botaoDiminuir = document.getElementById("decrease-font");
    const botaoContraste = document.getElementById("toggle-contrast");
    const botaoRestaurar = document.getElementById("reset-accessibility");

    // Recupera as preferências salvas
    let configuracoes = {
        tamanhoFonte: 1,
        altoContraste: false
    };

    try {
        const preferenciasSalvas = localStorage.getItem(chaveArmazenamento);

        if (preferenciasSalvas) {
            const dados = JSON.parse(preferenciasSalvas);

            configuracoes.tamanhoFonte = Math.min(
                1.4,
                Math.max(0.8, Number(dados.tamanhoFonte) || 1)
            );

            configuracoes.altoContraste = dados.altoContraste === true;
        }
    } catch (erro) {
        console.warn("Não foi possível recuperar as preferências.", erro);
    }

    // Aplica as configurações em qualquer página
    function aplicarConfiguracoes() {

        document.documentElement.style.fontSize =
            `${configuracoes.tamanhoFonte * 100}%`;

        document.documentElement.classList.toggle(
            "high-contrast",
            configuracoes.altoContraste
        );

        if (botaoContraste) {
            botaoContraste.textContent =
                configuracoes.altoContraste ? "Desativar" : "Ativar";

            botaoContraste.setAttribute(
                "aria-pressed",
                String(configuracoes.altoContraste)
            );
        }

        salvarConfiguracoes();
    }

    // Salva as preferências no navegador
    function salvarConfiguracoes() {
        try {
            localStorage.setItem(
                chaveArmazenamento,
                JSON.stringify(configuracoes)
            );
        } catch (erro) {
            console.warn("Não foi possível salvar as preferências.", erro);
        }
    }

    // Aumenta a fonte
    if (botaoAumentar) {
        botaoAumentar.addEventListener("click", () => {
            configuracoes.tamanhoFonte = Math.min(
                1.4,
                Math.round((configuracoes.tamanhoFonte + 0.1) * 10) / 10
            );

            aplicarConfiguracoes();
        });
    }

    // Diminui a fonte
    if (botaoDiminuir) {
        botaoDiminuir.addEventListener("click", () => {
            configuracoes.tamanhoFonte = Math.max(
                0.8,
                Math.round((configuracoes.tamanhoFonte - 0.1) * 10) / 10
            );

            aplicarConfiguracoes();
        });
    }

    // Ativa ou desativa o alto contraste
    if (botaoContraste) {
        botaoContraste.addEventListener("click", () => {
            configuracoes.altoContraste = !configuracoes.altoContraste;

            aplicarConfiguracoes();
        });
    }

    // Restaura as configurações originais
    if (botaoRestaurar) {
        botaoRestaurar.addEventListener("click", () => {
            configuracoes = {
                tamanhoFonte: 1,
                altoContraste: false
            };

            aplicarConfiguracoes();
        });
    }

    // Aplica as preferências salvas ao abrir a página
    aplicarConfiguracoes();

});
