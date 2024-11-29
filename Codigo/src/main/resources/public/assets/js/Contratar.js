let anuncioExists = false;
const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

async function isProfissional(userId) {
    try {
        const response = await fetch(`/profissional/${userId}`);
        if (response.ok) {
            return true;
        } else if (response.status == 500) {
            return false;
        }
        return false;
    } catch (error) {
        console.error("Erro: ", error);
        return false;
    }
}

async function cancelarServico(anuncio){
    try {
        const response = await fetch(`/anuncio/${anuncio.id}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        });

        if (response.ok) {
            alert('Anuncio cancelado com sucesso!');
            this.location.reload();
        } else {
            alert('Erro ao cancelar o contrato.');
        }
    } catch (error) {
        console.error('Erro ao cancelar o anuncio:', error);
        alert('Ocorreu um erro ao cancelar o anuncio.');
    }
}

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
}

async function carregarAnuncios() {
    try {
        const response = await fetch(`/anuncio/listar`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        });
        if (response.ok) {
            const anuncios = await response.json();
            const itemsContainer = document.getElementById('menu_dos_cards');
            itemsContainer.innerHTML = ''; // Limpa o contêiner
            const items = await Promise.all(anuncios.map(async anuncio => {
                const profissional = await carregarProfissional(anuncio.profissionalId);
                if (profissional) {
                    const card = document.createElement("div");
                    card.classList.add("card");
                    card.dataset.servico = anuncio.tipoServico;
                    card.dataset.preco = anuncio.preco;
                    card.innerHTML = `
                        <img src="${profissional.foto_perfil}" alt="Foto de ${profissional.nome}" class="card-foto">
                        <h3>${profissional.nome}</h3>
                        <p><span class="anuncio-servico"><strong>Serviço: ${capitalizeFirstLetter(anuncio.tipoServico)}</strong></span></p>
                        <p><span class="anuncio-preco"><strong>Preço: R$${anuncio.preco}</strong></span></p>
                        <p><strong>Descrição:</strong> ${anuncio.descricao}</p>
                        <button class="contratar-btn" data-id="${anuncio.id}">${anuncio.profissionalId === usuarioLogado.id ? 'Cancelar Anúncio' : 'Contratar'}</button>
                        `;
                    itemsContainer.appendChild(card);
                    const contratarBtn = card.querySelector(".contratar-btn");
                    if (anuncio.profissionalId === usuarioLogado.id) {
                        contratarBtn.addEventListener("click", () => cancelarServico(anuncio));
                        anuncioExists = true;
                    } else {
                        contratarBtn.addEventListener("click", () => contratarServico(anuncio));
                    }
                    return card;
                } else {
                    console.error(`Profissional com ID ${anuncio.profissionalId} não encontrado.`);
                    return null;
                }
            }));
            return items.filter(item => item !== null);
        } else {
            const result = await response.text();
            console.error('Erro na resposta:', result);
            const itemsContainer = document.getElementById('menu_dos_cards');
            itemsContainer.innerHTML = "Nenhum anúncio disponível.";
            itemsContainer.style.borderStyle = "none";
            itemsContainer.style.backgroundColor = "#1a1a1a"
            return [];
        }
    } catch (error) {
        console.error('Erro ao buscar anuncios: ' + error.message);
        return [];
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
    contratarBtn.addEventListener("click", () => contratarServico(anuncio));
}

function contratarServico(anuncio) {
    const pixInfo = {
        valor: anuncio.preco,
        descricao: anuncio.descricao,
    };
    const payload = `valor=${pixInfo.valor}&descricao=${pixInfo.descricao}`;
    const qrCodeCanvas = document.getElementById("qrCodeCanvas");
    const modalPagamento = document.getElementById("modalPagamento");
    QRCode.toCanvas(qrCodeCanvas, payload, (error) => {
        if (error) console.error(error);
    });
    window.addEventListener("click", (event) => {
        if (event.target === modalPagamento) {
            modalPagamento.style.display = "none";
        }
    });
    modalPagamento.style.display = "block";
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    let dataInicio = new Date();
    dataInicio = new Date().toISOString().split('T')[0];
    let dataFim = new Date(dataInicio);
    dataFim.setDate(dataFim.getDate() + 30);
    dataFim = dataFim.toISOString().split('T')[0];
    const contrato = {
        idProfissional: anuncio.profissionalId,
        idUsuario: usuarioLogado.id,
        idAnuncio: anuncio.id,
        dataInicio: dataInicio,
        dataFim: dataFim,
        status: true,
    }
    document.getElementById("confirmarPagamento").addEventListener("click", async () => {
        try {
            const response = await fetch(`/contrato/adicionar`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(contrato),
            });

            if (response.ok) {
                alert("Serviço contratado com sucesso!");
                document.getElementById("modalPagamento").style.display = "none";
            } else {
                alert("Falha ao processar o pagamento. Tente novamente.");
            }
        } catch (error) {
            console.error(error);
            alert("Erro ao confirmar pagamento: " + error.message);
        }
    });
}

document.addEventListener("DOMContentLoaded", async function () {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    const tipoServicoSelect = document.getElementById('tipo_servico');
    const modal = document.getElementById("modal_criar_anuncio");
    const btnCriarAnuncio = document.getElementById("btn_criar_anuncio");
    const spanClose = modal.querySelector(".close");
    const formCriarAnuncio = document.getElementById("form_criar_anuncio");
    const onlyProfissional = document.getElementById('onlyProfissional');
    let profissional = null;
    onlyProfissional.style.display = 'none';
    if (!usuarioLogado) {
        window.location.href = "Login.html";
        return;
    }
    if (await isProfissional(usuarioLogado.id)) {
        onlyProfissional.style.display = 'list-item';
        btnCriarAnuncio.style.display = "block";
        const response = await fetch(`/profissional/getPerm/${usuarioLogado.id}`);
        profissional = await response.json();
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
    if (profissional && profissional.isPersonal && profissional.isNutricionista) {
        tipoServicoSelect.disabled = false; // Habilita o select
        tipoServicoSelect.querySelectorAll('option').forEach(option => {option.disabled = false;}); // Habilita todas as opções
    }
    else if (profissional && profissional.isPersonal) {
        tipoServicoSelect.disabled = false; // Habilita o select
        tipoServicoSelect.querySelectorAll('option').forEach(option => {
            option.disabled = option.value === 'dieta' || option.value === 'ambos';
        });
    }
    else if (profissional && profissional.isNutricionista) {
        tipoServicoSelect.disabled = false; // Habilita o select
        tipoServicoSelect.querySelectorAll('option').forEach(option => {
            option.disabled = option.value === 'treino' || option.value === 'ambos';
        });
    }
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
                    this.location.reload();
                } else {
                    alert("Erro ao criar o anúncio. Tente novamente.");
                }
            })
            .catch((error) => {
                console.error("Erro ao enviar os dados:", error);
                alert("Erro ao criar o anúncio. Verifique sua conexão.");
            });
    });

    const items = await carregarAnuncios();
    const filtroServico = document.getElementById('filtro_servico');
    const filtroPreco = document.getElementById('filtro_preco');
    const itemsContainer = document.getElementById('menu_dos_cards');

    filtroServico.addEventListener('change', filtrarItens);
    filtroPreco.addEventListener('change', filtrarItens);

    function filtrarItens() {
        const servico = filtroServico.value;
        const preco = filtroPreco.value;

        let filteredItems = items;

        // Filtrar por serviço
        if (servico === 'treino') {
            filteredItems = filteredItems.filter(item => item.dataset.servico === servico || item.dataset.servico == "ambos");
        } else if (servico === 'dieta') {
            filteredItems = filteredItems.filter(item => item.dataset.servico === servico || item.dataset.servico == "ambos");
        }

        // Ordenar por preço
        if (preco === 'baixo') {
            filteredItems.sort((a, b) => parseFloat(a.dataset.preco) - parseFloat(b.dataset.preco));
        } else if (preco === 'medio') {
            filteredItems.sort((a, b) => parseFloat(b.dataset.preco) - parseFloat(a.dataset.preco));
        }

        // Limpar o contêiner e adicionar os itens filtrados
        itemsContainer.innerHTML = '';
        if(filteredItems.length > 0){
            filteredItems.forEach(item => itemsContainer.appendChild(item));
        } else {
            itemsContainer.innerHTML = "Nenhum anúncio encontrado."
            itemsContainer.style.border = "none";
            itemsContainer.style.backgroundColor = "#1a1a1a";
        }
    }
    if(anuncioExists){
        btnCriarAnuncio.style.display = "none";
    }
});
