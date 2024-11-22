async function enviarDadosProfissional(event) {
    event.preventDefault();
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    const educacaoFisica = document.querySelector('input[name="profissional-educacao-fisica"]:checked').value == 1 ? 1 : 0;
    const nutricao = document.querySelector('input[name="profissional-nutricao"]:checked').value == 1 ? 1 : 0;
    const crn = nutricao ? document.getElementById("crn").value : null;
    const id = usuarioLogado.id;
    const dadosProfissional = {
        id: id,
        isPersonal: educacaoFisica,
        isNutri: nutricao,
        crn: crn
    };
    try {
        const response = await fetch("/profissional/cadastro", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosProfissional)
        });

        if (response.ok) {
            const data = await response.json();
            window.location.href = "/pages/Perfil.html";
            //console.log("Dados enviados com sucesso:", data);
        } else {
            console.log("Erro ao enviar os dados:", response.statusText);
        }
    } catch (error) {
        console.log("Erro ao enviar a requisição:", error);
    }
}

// Função para mostrar o campo de CRN
function mostrarCampoCRN() {
    document.getElementById("campo-crn").style.display = "block";
}

// Função para ocultar o campo de CRN
function ocultarCampoCRN() {
    document.getElementById("campo-crn").style.display = "none";
}

// Exibe o modal quando a página carrega
window.onload = function () {
    const modal = document.getElementById("modal-termos");
    const btnAceitar = document.getElementById("btn-aceitar");
    const btnRecusar = document.getElementById("btn-recusar");

    // Mostra o modal
    modal.style.display = "flex";

    // Ação ao clicar em "Aceitar"
    btnAceitar.onclick = function () {
        modal.style.display = "none"; // Esconde o modal
    };

    // Ação ao clicar em "Recusar"
    btnRecusar.onclick = function () {
        window.location.href = "/pages/Perfil.html"; // Altere para a URL do perfil
    };
};
