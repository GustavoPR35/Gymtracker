const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

async function isProfissional(userId){
    try {
        const response = await fetch(`/profissional/${userId}`)
        if(response.ok){
            return true
        } else if (response.status == 500){
            return false;
        }
        return false;
    } catch (error) {
        console.error("Erro: ", error);
        return false;
    }
}

async function getAnuncio(idAnuncio) {
    try {
        const response = await fetch(`/anuncio/get/${idAnuncio}`);
        if (!response.ok) throw new Error(`Erro ao buscar anúncio com ID ${idAnuncio}`);
        const anuncio = await response.json();
        return anuncio;
    } catch (error) {
        console.error("Erro ao buscar anúncio:", error);
        return null;
    }
}

function parseDataPortugues(dataString) {
    const meses = {
        jan: "01", fev: "02", mar: "03", abr: "04", mai: "05", jun: "06",
        jul: "07", ago: "08", set: "09", out: "10", nov: "11", dez: "12"
    };

    const [mes, dia, ano] = dataString.toLowerCase().split(" ");
    const mesNumero = meses[mes];
    if (!mesNumero) throw new Error(`Mês inválido: ${mes}`);
    
    return new Date(`${ano}-${mesNumero}-${dia}`);
}

async function carregarAnuncios(profissionalId){
    try {
        const response = await fetch(`/anuncio/listar`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        });
        if (response.ok) {
            const anuncios = await response.json();
            for (const anuncio of anuncios) {
                const profissional = await carregarProfissional(anuncio.profissionalId);
                if (profissional.id == usuarioLogado.id) {
                    montarCard(anuncio, profissional);
                } else {
                    cancelarProfissional();
                }
            }
        } else {
            const result = await response.text();
            cancelarProfissional();
        }
    } catch (error) {
        console.error('Erro ao buscar anuncios: ' + error.message);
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

async function carregarContratos(profissionalId) {
    try {
        const container = document.getElementById("info-contratos");
        container.innerHTML = "<p>Carregando contratos...</p>";

        // Fazendo a requisição
        const response = await fetch(`/contrato/listar/${profissionalId}`);
        if (!response.ok){
            carregarAnuncios(profissionalId);
            return;
        } 

        const contratos = await response.json();

        const usuariosPromises = contratos.map(contrato =>
            fetch(`/usuario/get/${contrato.idUsuario}`).then(res => {
                if (!res.ok) throw new Error("Erro ao buscar usuário.");
                return res.json();
            })
        );

        // Resolvendo todas as requisições dos usuários
        const usuarios = await Promise.all(usuariosPromises);

        // Limpar o container
        container.innerHTML = "";

        for (const contrato of contratos) {
            if (!contrato.status) continue;
            const anuncio = await getAnuncio(contrato.idAnuncio);
            const usuario = usuarios.find(u => u.id === contrato.idUsuario);
            const card = document.createElement("div");
            const dataInicio = parseDataPortugues(contrato.dataInicio);
            const dataFim = parseDataPortugues(contrato.dataFim);
        
            card.classList.add("card");
            card.innerHTML = `
                <h3>Usuário: ${usuario ? usuario.nome : "Desconhecido"}</h3>
                <p><strong>Início:</strong> ${new Date(dataInicio).toLocaleDateString()}</p>
                <p><strong>Fim:</strong> ${new Date(dataFim).toLocaleDateString()}</p>
                <p><strong>Status:</strong> Ativo</p>
                <button class="cancelar-contrato">Cancelar contrato</button>
            `;
                // Adicionar evento ao botão de cancelar contrato
            const botaoCancelar = card.querySelector('.cancelar-contrato');
            botaoCancelar.onclick = async () => {
                const confirmar = confirm("Tem certeza de que deseja cancelar este contrato?");
                if (confirmar) {
                    try {
                        const response = await fetch(`/contrato/${contrato.id}`, {
                            method: 'DELETE', // Ou 'PATCH/DELETE', dependendo da implementação do backend
                            headers: {
                                'Content-Type': 'application/json',
                            },
                        });

                        if (response.ok) {
                            alert('Contrato cancelado com sucesso!');
                            card.remove(); // Remove o card da página
                            carregarContratos(usuarioLogado.id);
                        } else {
                            alert('Erro ao cancelar o contrato.');
                        }
                    } catch (error) {
                        console.error('Erro ao cancelar o contrato:', error);
                        alert('Ocorreu um erro ao cancelar o contrato.');
                    }
                }
            };
            container.appendChild(card);
        }        
    } catch (error) {
        console.error("Erro ao carregar os contratos:", error);
        document.getElementById("container-conteudo").innerHTML = "<p>Erro ao carregar os contratos. Tente novamente mais tarde.</p>";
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
            carregarContratos(usuarioLogado.id);
        } else {
            alert('Erro ao cancelar o contrato.');
        }
    } catch (error) {
        console.error('Erro ao cancelar o anuncio:', error);
        alert('Ocorreu um erro ao cancelar o anuncio.');
    }
}

async function cancelarProfissional(){
    const containerDiv = document.getElementById('info-contratos');
    containerDiv.innerHTML = "";
    containerDiv.style.flexDirection = "column";
    containerDiv.style.justifyContent = "center";
    containerDiv.style.alignItems = "center";
    const cancelarBtn = document.createElement("button");
    const despedida = document.createElement("h2");
    despedida.innerHTML = "Você não tem nenhum contrato ou anúncio ativo! Sentiremos sua falta 😥"
    cancelarBtn.innerHTML = "Desativar conta profissional";
    cancelarBtn.setAttribute("id", "cancelarBtn");
    cancelarBtn.addEventListener('click', async () => {    
        const confirmar = confirm("Tem certeza de que deseja desativar sua conta profissional?");
        if (!confirmar) return;
        try {
            const response = await fetch(`/profissional/${usuarioLogado.id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
    
            if (response.ok) {
                alert("Conta profissional desativada com sucesso!");
                window.location.href = "Perfil.html";
            } else {
                alert("Erro ao excluir o profissional.");
            }
        } catch (error) {
            console.error("Erro ao tentar excluir o profissional:", error);
            alert("Ocorreu um erro ao excluir o profissional.");
        }
    });
    containerDiv.appendChild(despedida);
    containerDiv.appendChild(cancelarBtn);
}

function montarCard(anuncio, profissional) {
    const menuDosCards = document.getElementById("info-contratos");
    menuDosCards.innerHTML = "";
    if(anuncio.profissionalId != usuarioLogado.id){ return; }
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h3>${profissional.nome}</h3>
        <p><strong>Serviço:</strong> ${anuncio.tipoServico}</p>
        <p><strong>Preço:</strong> R$${anuncio.preco}</p>
        <p><strong>Descrição:</strong> ${anuncio.descricao}</p>
        <button class="cancelar-btn" data-id="${anuncio.id}">Cancelar</button>
    `;

    menuDosCards.appendChild(card);
    const cancelarBtn = card.querySelector(".cancelar-btn");
    cancelarBtn.addEventListener("click", () => cancelarServico(anuncio));
}

document.addEventListener('DOMContentLoaded', async function () {
    if(!await isProfissional(usuarioLogado.id)){
        window.location.href = 'Home.html';
    }
    carregarContratos(usuarioLogado.id);
})
