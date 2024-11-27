async function carregarAnuncios(){
    try {
        const response = await fetch(`/anuncio/listar`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        });
        if (response.ok) {
            const anuncios = await response.json();
            console.log(anuncios);
            for (const anuncio of anuncios) {
                const profissional = await carregarProfissional(anuncio.profissionalId);
                if (profissional) {
                    console.log(profissional);
                    montarCard(anuncio, profissional);
                } else {
                    console.error(`Profissional com ID ${anuncio.profissionalId} não encontrado.`);
                }
            }
        } else {
            const result = await response.text();
            console.error('Erro na resposta:', result);
            alert('Erro ao buscar anuncios.');
        }
    } catch (error) {
        alert('Erro ao buscar anuncios: ' + error.message);
    }
}

async function carregarProfissional(profissionalId) {
    try {
        const response = await fetch(`/profissional/${profissionalId}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        });
        if (response.ok) {
            return await response.json();
        } else {
            console.error(`Erro ao buscar profissional ${profissionalId}`);
            return null;
        }
    } catch (error) {
        console.error(`Erro ao buscar profissional ${profissionalId}: `, error.message);
        return null;
    }
}

function montarCard(anuncio, profissional) {
    const menuDosCards = document.getElementById("menu_dos_cards");

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <img src="${profissional.foto_perfil}" alt="Foto de ${profissional.nome}" class="card-foto">
        <h3>${profissional.nome}</h3>
        <p><strong>Serviço:</strong> ${anuncio.tipoServico}</p>
        <p><strong>Preço:</strong> R$${anuncio.preco}</p>
        <p><strong>Descrição:</strong> ${anuncio.descricao}</p>
        <button class="contratar-btn" data-id="${anuncio.id}">Contratar</button>
    `;

    menuDosCards.appendChild(card);
    const contratarBtn = card.querySelector(".contratar-btn");
    contratarBtn.addEventListener("click", () => contratarServico(anuncio.id));
}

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
            profissionalId: usuarioLogado.id,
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
    carregarAnuncios();
});