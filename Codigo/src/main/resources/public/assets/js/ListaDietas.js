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
<<<<<<< HEAD
=======
            // Você pode redirecionar para a página de visualização das dietas aqui, se desejar
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
        } else {
            const result = await response.json();
            alert('Erro ao criar dieta: ' + result.mensagem);
        }
    } catch (error) {
        alert('Erro ao enviar requisição: ' + error.message);
    }
}

<<<<<<< HEAD
async function listarDietas() {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (!usuarioLogado) {
        alert("Usuário não está logado.");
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
=======
// Função para listar as dietas
function listarDietas() {
    let dietas = JSON.parse(localStorage.getItem('dietas')) || [];
    let dietasContainer = document.getElementsByClassName('lista-dietas')[0];
    let btnVisualizar = document.getElementById("btn-visualizar-dieta");

    // Se não houver dietas
    if (dietas.length == 0) {
        dietasContainer.innerHTML = '<p>Você não possui nenhuma dieta.</p>';
        btnVisualizar.disabled = true;
        return;
    }

    // Limpar o container antes de adicionar novas dietas
    dietasContainer.innerHTML = '';
    
    // Adicionar cada dieta ao container
    dietas.forEach((dieta) => {
        let label = document.createElement('label');
        label.classList.add('dieta');
        label.setAttribute('for', dieta.id);
    
        let input = document.createElement('input');
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
        input.type = 'radio';
        input.id = dieta.id;
        input.name = 'id-dieta';
        input.value = dieta.id;
<<<<<<< HEAD

        const span = document.createElement('span');
        span.textContent = dieta.nome;

        label.appendChild(input);
        label.appendChild(span);

        listaDietasContainer.appendChild(label);
    });
=======
    
        let span = document.createElement('span');
        span.innerText = dieta.nome;

        // Append do input e do span no label
        label.appendChild(input);
        label.appendChild(span);
        dietasContainer.appendChild(label);
    });

    // Habilitar o botão visualizar se houver dietas
    btnVisualizar.disabled = false;

    // Aqui, adiciona o evento ao botão de visualizar
    document.getElementById("btn-visualizar-dieta").onclick = function(event) {
        event.preventDefault(); // Evitar o envio do formulário padrão

        // Obter a dieta selecionada
        const selectedDiet = document.querySelector('input[name="id-dieta"]:checked');

        if (selectedDiet) {
            const dietaId = selectedDiet.value; // Obter o ID da dieta
            // Redirecionar para a nova página com o ID na URL
            window.location.href = `Dieta.html?id-dieta=${dietaId}`;
        } else {
            alert("Por favor, selecione uma dieta."); // Avisar se nenhuma dieta foi selecionada
        }
    };
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
}

// Adicionar listeners ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('container-criar-dieta');
    const openModalBtn = document.getElementById('btn-abrir-criacao');
    const closeModal = document.getElementById('fechar-criacao');
<<<<<<< HEAD
    const visualizarDietaBtn = document.getElementById('btn-visualizar-dieta');
=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
    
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

<<<<<<< HEAD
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

=======
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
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

<<<<<<< HEAD
window.onload = function() {
    init();
}
=======
<<<<<<< HEAD
window.onload = init;
=======
window.onload = init;
>>>>>>> f671fb27031a089c8693405ccba3e92ad870b6ad
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
