
const formularioEmpresa = document.getElementById("form-cadastro-empresa");
const mensagemCadastro = document.getElementById("mensagem-cadastro-empresa");

formularioEmpresa.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const senha = document.getElementById("senha-empresa").value;
    const confirmarSenha = document.getElementById("confirmar-senha").value;

    // Verifica se as senhas são iguais
    if (senha !== confirmarSenha) {
        let mensagemErro = document.getElementById("erro-senha");

        if (!mensagemErro) {
            mensagemErro = document.createElement("p");
            mensagemErro.id = "erro-senha";
            mensagemErro.classList.add("company-error");
            mensagemErro.setAttribute("role", "alert");

            formularioEmpresa.insertBefore(
                mensagemErro,
                formularioEmpresa.querySelector(".company-submit")
            );
        }

        mensagemErro.textContent =
            "As senhas não coincidem. Verifique e tente novamente.";

        document.getElementById("confirmar-senha").focus();

        return;
    }

    // Remove mensagem de erro, caso exista
    const mensagemErro = document.getElementById("erro-senha");

    if (mensagemErro) {
        mensagemErro.remove();
    }

    // Esconde o formulário sem apagar a mensagem de confirmação
    formularioEmpresa.querySelector(".company-form-grid").hidden = true;
    formularioEmpresa.querySelector(".company-submit").hidden = true;
    formularioEmpresa.querySelector(".company-form-note").hidden = true;

    // Exibe a confirmação
    mensagemCadastro.hidden = false;

    mensagemCadastro.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});
