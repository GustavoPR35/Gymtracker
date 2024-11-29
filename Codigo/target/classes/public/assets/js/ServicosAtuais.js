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

async function verificarFicha(idUsuario) {
    try {
        const response = await fetch(`/fichas/profissional/${usuarioLogado.id}?idUsuario=${idUsuario}`);
        if (!response.ok) throw new Error("Erro ao verificar ficha.");
        const ficha = await response.json();
        return ficha; 
    } catch (error) {
        console.error("Erro ao verificar ficha:", error);
        return false;
    }
}

async function verificarDieta(idUsuario) {
    try {
        const response = await fetch(`/dieta/profissional/${usuarioLogado.id}?idUsuario=${idUsuario}`);
        if (!response.ok) throw new Error("Erro ao verificar dieta.");
        const dieta = await response.json();
        return dieta; 
    } catch (error) {
        console.error("Erro ao verificar dieta:", error);
        return false;
    }
}

async function criarFichaTreino(idUsuario, nomeUsuario){
    const modal = document.getElementById('criar-ficha');
    let labelNomeFicha = document.getElementById('workout-name');
    labelNomeFicha.value = "";
    let formFicha = document.getElementById('workout-form');
    const spanNome = document.getElementById('nomeUsuarioFicha');
    spanNome.innerHTML = nomeUsuario;
    const closeModal = document.getElementById('fechar-criacao-ficha');
    modal.style.display = 'flex';
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
    closeModal.onclick = function() {
        modal.style.display = 'none';
    };
    formFicha.addEventListener('submit', async function(event) {
        event.preventDefault();
        const formData = new FormData(this);
        formData.append("idUsuario", idUsuario);
        formData.append("idCriador", usuarioLogado.id);
        try {
            const response = await fetch('/fichas', {
                method: 'POST',
                body: new URLSearchParams(formData)
            });
            if (response.ok) {
                alert("Ficha criada com sucesso.");
                carregarContratos(usuarioLogado.id);
            } else {
                alert("Erro ao criar ficha.");
            }
            modal.style.display = "none";
        } catch (error) {
            console.error('Erro:', error);
        }
    });
}

async function editarFichaTreino(idFicha){
    window.location.href = `CadastroExercicio.html?id_ficha=${idFicha}`;
}

async function criarDieta(idUsuario, nomeUsuario){
    const modal = document.getElementById('criar-dieta');
    let labelNomeDieta = document.getElementById('dieta-name');
    labelNomeDieta.value = "";
    let formDieta = document.getElementById('dieta-form');
    const spanNome = document.getElementById('nomeUsuarioDieta');
    spanNome.innerHTML = nomeUsuario;
    const closeModal = document.getElementById('fechar-criacao-dieta');
    modal.style.display = 'flex';
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    };
    closeModal.onclick = function() {
        modal.style.display = 'none';
    };
    formDieta.addEventListener('submit', async function(event) {
        event.preventDefault();
        const formData = new FormData(this);
        const dietaData = new URLSearchParams();
        dietaData.append("id_usuario", idUsuario);
        dietaData.append("id_criador", usuarioLogado.id);
        dietaData.append("nome", formData.get("nome"));
        try {
            const response = await fetch('/dieta/criar', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: dietaData.toString()
            });
            if (response.ok) {
                alert("Dieta criada com sucesso.");
                carregarContratos(usuarioLogado.id);
            } else {
                alert("Erro ao criar dieta.");
            }
            modal.style.display = "none";
        } catch (error) {
            console.error('Erro:', error);
        }
    });
}

async function editarDieta(idDieta){
    window.location.href = `Dieta.html?id=${idDieta}`;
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

async function carregarContratos(profissionalId) {
    try {
        const container = document.getElementById("container-conteudo");
        container.innerHTML = "<p>Carregando contratos...</p>";

        // Fazendo a requisição
        const response = await fetch(`/contrato/listar/${profissionalId}`);
        if (!response.ok){
            container.innerHTML = "Nenhum contrato encontrado!";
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
                <p><strong>Status:</strong> ${contrato.status ? "Ativo" : "Encerrado"}</p>
            `;
        
            if (anuncio.tipoServico === "treino" || anuncio.tipoServico === "ambos") {
                let fichaExiste = await verificarFicha(contrato.idUsuario);
                const botaoTreino = document.createElement("button");
                botaoTreino.textContent = fichaExiste ? "Editar Ficha de Treino" : "Criar Ficha de Treino";
                botaoTreino.onclick = () => fichaExiste != false ? editarFichaTreino(fichaExiste.id_ficha) : criarFichaTreino(contrato.idUsuario, usuario.nome);
                card.appendChild(botaoTreino);
            }
        
            if (anuncio.tipoServico === "dieta" || anuncio.tipoServico === "ambos") {
                let dietaExiste = await verificarDieta(contrato.idUsuario);
                const botaoDieta = document.createElement("button");
                botaoDieta.textContent = dietaExiste ? "Editar Dieta" : "Criar Dieta";
                botaoDieta.onclick = () => dietaExiste != false ? editarDieta(dietaExiste.id) : criarDieta(contrato.idUsuario, usuario.nome);
                card.appendChild(botaoDieta);
            }
        
            container.appendChild(card);
        }        
    } catch (error) {
        console.error("Erro ao carregar os contratos:", error);
        document.getElementById("container-conteudo").innerHTML = "<p>Erro ao carregar os contratos. Tente novamente mais tarde.</p>";
    }
}

document.addEventListener('DOMContentLoaded', async function () {
    if(!await isProfissional(usuarioLogado.id)){
        window.location.href = 'Home.html';
    }
    carregarContratos(usuarioLogado.id);
})