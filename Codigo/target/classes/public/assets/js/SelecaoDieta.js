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

function preencherListaDietas(dietas) {
    const listaDietasContainer = document.querySelector('.lista-dietas');
    listaDietasContainer.innerHTML = ''; // Limpa a lista antes de adicionar as dietas

    dietas.forEach(dieta => {
        const label = document.createElement('label');
        label.classList.add('dieta');
        label.setAttribute('for', dieta.id);

        const input = document.createElement('input');
        input.type = 'radio';
        input.id = dieta.id;
        input.name = 'id-dieta';
        input.value = dieta.id;

        const span = document.createElement('span');
        span.textContent = dieta.nome;

        label.appendChild(input);
        label.appendChild(span);

        listaDietasContainer.appendChild(label);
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