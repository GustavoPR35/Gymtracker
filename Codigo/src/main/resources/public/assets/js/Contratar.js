async function isProfissional(userId){
    try {
        const response = await fetch(`/profissional/${userId}`)
        if(response.ok){
            return true;
        }
        return false;
    } catch (error) {
        return false;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    const modal = document.getElementById("modal_criar_anuncio");
    const btnCriarAnuncio = document.getElementById("btn_criar_anuncio");
    const spanClose = modal.querySelector(".close");
    const formCriarAnuncio = document.getElementById("form_criar_anuncio");
    if (!usuarioLogado) {
        window.location.href = "Login.html";
        return;
    }
    if (isProfissional(usuarioLogado.id)) {
        btnCriarAnuncio.style.display = "block";
    }
    btnCriarAnuncio.addEventListener("click", () => {
        modal.style.display = "block";
    });
    spanClose.addEventListener("click", () => {
        modal.style.display = "none";
    });
    window.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
    formCriarAnuncio.addEventListener("submit", (event) => {
        event.preventDefault();
        let preco = parseFloat(document.getElementById("preco").value);
        preco = preco.toFixed(2);
        const formData = {
            tipoServico: document.getElementById("tipo_servico").value,
            descricao: document.getElementById("descricao").value,
            preco: preco,
        };

        fetch("/anuncio/criar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        })
            .then((response) => {
                if (response.ok) {
                    alert("Anúncio criado com sucesso!");
                    modal.style.display = "none";
                } else {
                    alert("Erro ao criar o anúncio. Tente novamente.");
                }
            })
            .catch((error) => {
                console.error("Erro ao enviar os dados:", error);
                alert("Erro ao criar o anúncio. Verifique sua conexão.");
            });
    });
});