const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
let isProcessing = false;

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

async function getSelecionado(){
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    try {
        const responseSelecionados = await fetch(`/selecionados/get/${usuarioLogado.id}`);
        if (!responseSelecionados.ok) {
            throw new Error("Erro ao obter dados selecionados.");
        }
        const selecionados = await responseSelecionados.json();

        if (selecionados.id_dieta) {
            const responseFicha = await fetch(`/dieta/${selecionados.id_dieta}`);
            if (!responseFicha.ok) {
                throw new Error("Erro ao obter a dieta.");
            }
            const dieta = await responseFicha.json();
            return dieta;
        }
    } catch (error) {
        console.error("Erro ao verificar dieta selecionada:", error);
    }
}

// Função para habilitar/desabilitar o botão com base no input do nome da dieta
function toggleButtonState() {
    const nomeDietaInput = document.getElementById('tst-nome-dieta');
    const viewButton = document.getElementById('btn-tst-criar-dietas');
    // Verifica se o campo de entrada está vazio
    const isInputValid = nomeDietaInput.value.trim() !== '';
    
    // Habilita o botão se o input for válido
    viewButton.disabled = !isInputValid;
}

// Função para criar uma dieta
async function criarDieta() {
    const modal = document.getElementById('container-criar-dieta');
    const nomeDieta = document.getElementById('tst-nome-dieta').value;
    
    // Pega o ID do usuário armazenado no localStorage
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (!nomeDieta || !usuarioLogado) {
        alert("Por favor, insira um nome para a dieta e certifique-se de que o usuário está logado.");
        return;
    }
    const dietaData = new URLSearchParams();
    dietaData.append('nome', nomeDieta);
    dietaData.append('id_usuario', usuarioLogado.id);
    dietaData.append('id_criador', usuarioLogado.id);
    try {
        const response = await fetch('/dieta/criar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: dietaData.toString()
        });
        
        if (response.ok) {
            const resultado = await response.json();
            alert('Dieta criada com sucesso! ID: ' + resultado.id); // Mostra a ID da nova dieta
            listarDietas();
            modal.style.display = 'none';
        } else {
            const result = await response.json();
            alert('Erro ao criar dieta: ' + result.mensagem);
        }
    } catch (error) {
        alert('Erro ao enviar requisição: ' + error.message);
    }
}

async function listarDietas() {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (!usuarioLogado) {
        window.location.href = "Login.html";
        return;
    }

    try {
        const response = await fetch(`/dieta/listar?id_usuario=${usuarioLogado.id}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json', // Aceitar JSON
            }
        });

        if (response.ok) {
            const dietas = await response.json();
            preencherListaDietas(dietas);
        } else {
            const result = await response.text(); // Pega a resposta como texto para depurar
            console.error('Erro na resposta:', result);
            alert('Erro ao buscar dietas.');
        }
    } catch (error) {
        alert('Erro ao buscar dietas: ' + error.message);
    }
}

async function selecionarDieta(idDieta) {
    try {
        const response = await fetch(`/selecionados/update`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                id_usuario: usuarioLogado.id,
                id_dieta: idDieta 
            }),
        });

        if (!response.ok) throw new Error('Erro ao atualizar a dieta selecionada.');
    } catch (error) {
        console.error('Erro ao selecionar dieta:', error);
    }
}

async function preencherListaDietas(dietas) {
    const listaDietasContainer = document.querySelector('.lista-dietas');
    let dietaSelecionada = await getSelecionado();
    listaDietasContainer.innerHTML = ''; // Limpa a lista antes de adicionar as dietas

    if (dietaSelecionada) {
        dietas = dietas.sort((a, b) => b.id === dietaSelecionada.id ? 1 : a.id === dietaSelecionada.id ? -1 : 0);
    }

    dietas.forEach(dieta => {
        const cardDieta = document.createElement('div');
        cardDieta.setAttribute("id", "cardDieta");
        const label = document.createElement('label');
        const input = document.createElement('input');
        const span = document.createElement('span');
        label.classList.add('dieta');
        label.setAttribute('for', dieta.id);
        input.type = 'radio';
        input.id = dieta.id;
        input.name = 'id-dieta';
        input.value = dieta.id;
        console.log(dietaSelecionada);
        console.log(dieta);
        if (dietaSelecionada && dieta.id === dietaSelecionada.id) {
            input.checked = true;
            cardDieta.classList.add("dieta-selecionada");
        }
        input.addEventListener('change', async function () {
            await selecionarDieta(dieta.id);
            preencherListaDietas(dietas);
        });
        span.textContent = dieta.nome;
        label.appendChild(input);
        label.appendChild(span);
        cardDieta.appendChild(label);
        listaDietasContainer.appendChild(cardDieta);
    });
}

// Adicionar listeners ao carregar a página
document.addEventListener('DOMContentLoaded', async function() {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    const modal = document.getElementById('container-criar-dieta');
    const openModalBtn = document.getElementById('btn-abrir-criacao');
    const closeModal = document.getElementById('fechar-criacao');
    const visualizarDietaBtn = document.getElementById('btn-visualizar-dieta');
    const onlyProfissional = document.getElementById('onlyProfissional');
    onlyProfissional.style.display = 'none';
    if(await isProfissional(usuarioLogado.id)){
        onlyProfissional.style.display = 'list-item';
    }
    
    // Abrir o modal
    openModalBtn.onclick = function() {
        modal.style.display = 'flex'; // Torna o modal visível
        document.getElementById('btn-tst-criar-dietas').innerHTML = 'Confirmar'; // Resetar texto do botão
    };

    // Fechar o modal ao clicar no 'x'
    closeModal.onclick = function() {
        modal.style.display = 'none'; // Oculta o modal
    };

    // Fechar o modal ao clicar fora dele
    window.onclick = function(event) {
        if (event.target === modal) {
            modal.style.display = 'none'; // Oculta o modal
        }
    };

    // Pegar o ID da dieta que quer visualizar
    visualizarDietaBtn.addEventListener("click", function() {
        const selectedDieta = document.querySelector('input[name="id-dieta"]:checked');
        if (selectedDieta) {
            const dietaId = selectedDieta.value;
            window.location.href = `Dieta.html?id=${dietaId}`;
        } else {
            alert("Por favor, selecione uma dieta para visualizar.");
        } 
    })

    // Adicionar listener ao input para habilitar/desabilitar o botão
    const nomeDietaInput = document.getElementById('tst-nome-dieta');
    nomeDietaInput.addEventListener('input', toggleButtonState);
});

// Inicializar o app
function init() {
    listarDietas();
    toggleButtonState(); // Habilitar/desabilitar botão ao carregar
    // Adicionar event listener para os radios
    const radios = document.querySelectorAll('input[name="id-dieta"]');
    radios.forEach(radio => {
        radio.addEventListener('change', toggleButtonState);
    });
}

window.onload = function() {
    init();
}