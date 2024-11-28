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

async function carregarContratos(profissionalId) {
    try {
        const container = document.getElementById("container-conteudo");
        container.innerHTML = "<p>Carregando contratos...</p>";

        // Fazendo a requisição
        const response = await fetch(`/contrato/listar/${profissionalId}`);
        if (!response.ok) throw new Error("Erro ao buscar contratos.");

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
                const botaoTreino = document.createElement("button");
                botaoTreino.textContent = "Criar Ficha de Treino";
                botaoTreino.onclick = () => criarFichaTreino(contrato.idUsuario);
                card.appendChild(botaoTreino);
            }
        
            if (anuncio.tipoServico === "dieta" || anuncio.tipoServico === "ambos") {
                const botaoDieta = document.createElement("button");
                botaoDieta.textContent = "Criar Dieta";
                botaoDieta.onclick = () => criarDieta(contrato.idUsuario);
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
    const perfil = JSON.parse(localStorage.getItem('usuarioLogado'));
    if(!await isProfissional(perfil.id)){
        window.location.href = 'Home.html';
    }
    carregarContratos(perfil.id);
})