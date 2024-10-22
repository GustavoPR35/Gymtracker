<<<<<<< HEAD:Codigo/target/classes/public/assets/js/dieta.js
let limite = 20; // Limite inicial de alimentos a serem exibidos
let alimentosExibidos = 0; // Contador de alimentos exibidos
let alimentosFiltrados = []; // Array para armazenar os alimentos filtrados
=======
// Carregar os alimentos do banco de dados (por exemplo, via fetch)
let alimentos = []; // Esta será preenchida com os alimentos

// Função para popular a lista de alimentos
function carregarAlimentos() {
  fetch('/alimentos') // Ajuste a URL para onde a lista de alimentos está sendo disponibilizada
    .then(response => response.json())
    .then(data => {
      alimentos = data;
      atualizarListaAlimentos(alimentos);
    });
}

// Atualizar a lista de alimentos no modal
function atualizarListaAlimentos(alimentos) {
  const lista = document.getElementById("lista-alimentos");
  lista.innerHTML = ""; // Limpar a lista atual

  alimentos.forEach(alimento => {
    const li = document.createElement("li");
    li.textContent = alimento.nome;
    li.onclick = () => selecionarAlimento(alimento);
    lista.appendChild(li);
  });
}

// Função para filtrar alimentos
function filtrarAlimentos() {
  const query = document.getElementById("pesquisa-alimento").value.toLowerCase();
  const alimentosFiltrados = alimentos.filter(alimento => alimento.nome.toLowerCase().includes(query));
  atualizarListaAlimentos(alimentosFiltrados);
}

// Abre o modal
function abrirModal() {
    document.getElementById("modal-alimentos").style.display = "block";
}
  
// Fecha o modal
function fecharModal() {
    document.getElementById("modal-alimentos").style.display = "none";
}

// Fecha o modal ao clicar fora dele
window.onclick = function(event) {
    if (event.target == document.getElementById("modal-alimentos")) {
        fecharModal();
    }
}


document.addEventListener('DOMContentLoaded', function () {
    function loadSavedData() {
        const dietaId = getParameterByName('id-dieta');
        const dieta = getDietaById(dietaId);
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4:Codigo/src/main/resources/public/assets/js/dieta.js

// Função para pegar o ID da dieta da URL
function getDietaId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

function adicionarAlimento(idAlimento, quantidade) {
    const idDieta = getDietaId(); // Supondo que você armazena o ID da dieta no localStorage
    console.log(`id dieta: ${parseInt(idDieta)}, id alimento: ${parseInt(idAlimento)} qtd: ${parseFloat(quantidade)}`);
    fetch('/dieta/alimento/adicionar', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id_dieta: parseInt(idDieta), id_alimento: parseInt(idAlimento), quantidade: parseFloat(quantidade) })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data.mensagem);
        //listarAlimentosDaDieta(); // Atualiza a lista de alimentos
    })
    .catch(error => {
        console.error('Erro:', error);
    });
}

async function carregarDieta() {
    const dietaId = getDietaId();
    try {
        const response = await fetch(`/dieta/${dietaId}`); // Substitua pela sua rota correta
        if (response.ok) {
            const dieta = await response.json();
            // Aqui você pode usar os dados para preencher sua página
            document.querySelector('h1').innerText = dieta.nome; // Exemplo
            document.getElementById('carbs-value').innerText = dieta.carboTotal + " g"; // Adapte conforme necessário
            document.getElementById('proteins-value').innerText = dieta.proteinaTotal + " g"; // Adapte conforme necessário
            document.getElementById('fats-value').innerText = dieta.gorduraTotal + " g"; // Adapte conforme necessário
            // Carregar alimentos se necessário
            //carregarAlimentos(dietaId);
        } else {
            console.error('Erro ao carregar dieta:', response.statusText);
        }
    } catch (error) {
        console.error('Erro ao fazer requisição:', error);
    }
}

async function carregarAlimentos() {
    try {
        const response = await fetch('/alimentos'); // O endpoint que retorna a lista de alimentos
        const alimentos = await response.json();

        // Preencher a lista de alimentos
        const listaAlimentos = document.getElementById('lista-alimentos');
        listaAlimentos.innerHTML = ''; // Limpa a lista

        alimentos.forEach(alimento => {
            const li = document.createElement('li');
            li.textContent = alimento.nome; // Supondo que 'nome' é a propriedade que contém o nome do alimento
            li.setAttribute('data-id', alimento.id); // Adiciona o ID do alimento para uso posterior
            li.onclick = function() {
                selecionarAlimento(alimento.id, alimento.nome); // Chama a função para selecionar o alimento
            };
            listaAlimentos.appendChild(li);
        });
    } catch (error) {
        console.error('Erro ao carregar alimentos:', error);
    }
}

<<<<<<< HEAD:Codigo/target/classes/public/assets/js/dieta.js
function filtrarAlimentos() {
    const pesquisa = document.getElementById('pesquisa-alimento').value.toLowerCase();
    const listaAlimentos = document.getElementById('lista-alimentos');
    listaAlimentos.innerHTML = ''; // Limpa a lista antes de preencher novamente
    alimentosExibidos = 0; // Reinicia o contador

    // Filtra os alimentos com base na pesquisa
    alimentosFiltrados = alimentos.filter(alimento => 
        alimento.nome.toLowerCase().includes(pesquisa)
    );

    // Exibe os alimentos filtrados dentro do limite
    alimentosFiltrados.forEach((alimento, index) => {
        if (index < limite) { // Verifica se ainda pode exibir mais alimentos
            const li = document.createElement('li');
            li.textContent = alimento.nome;
            listaAlimentos.appendChild(li);
            alimentosExibidos++;
        }
    });

    // Mostra o botão "Carregar mais" se houver mais alimentos para exibir
    if (alimentosFiltrados.length > limite) {
        document.getElementById('load-more').style.display = 'block';
    } else {
        document.getElementById('load-more').style.display = 'none';
    }
}

function removerAlimentoDaDieta(idAlimento) {
    const idDieta = getDietaId(); // Pega o ID da dieta do localStorage

    fetch('/dieta/alimento/remover', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id_dieta: idDieta, id_alimento: idAlimento })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data.mensagem);
        listarAlimentosDaDieta(); // Atualiza a lista de alimentos
    })
    .catch(error => {
        console.error('Erro:', error);
    });
}

function listarAlimentosDaDieta() {
    const idDieta = getDietaId(); // Pega o ID da dieta do localStorage

    fetch(`/dieta/${idDieta}`)
    .then(response => response.json())
    .then(data => {
        const listaAlimentos = document.getElementById('lista-alimentos'); // Supondo que você tem um elemento para mostrar a lista
        listaAlimentos.innerHTML = ''; // Limpa a lista atual

        data.alimentos.forEach(alimento => {
            const li = document.createElement('li');
            li.textContent = `${alimento.nome} - ${alimento.quantidade}g`;
            
            // Botão para remover
            const btnRemover = document.createElement('button');
            btnRemover.textContent = 'Remover';
            btnRemover.onclick = () => removerAlimentoDaDieta(alimento.id);

            li.appendChild(btnRemover);
            listaAlimentos.appendChild(li);
        });
    })
    .catch(error => {
        console.error('Erro:', error);
    });
}

function selecionarAlimento(id, nome) {
    const quantidade = prompt(`Quantas gramas de ${nome} você deseja adicionar?`);
    if (quantidade && !isNaN(quantidade)) {
        adicionarAlimento(id, quantidade);
    }
}


// Abre o modal
function abrirModal() {
    document.getElementById("modal-alimentos").style.display = "block";
    carregarAlimentos();
}
  
  // Fecha o modal
function fecharModal() {
    document.getElementById("modal-alimentos").style.display = "none";
}
  
  // Fecha o modal ao clicar fora dele
window.onclick = function(event) {
    if (event.target == document.getElementById("modal-alimentos")) {
        fecharModal();
    }
}

// Chame a função para carregar a dieta quando a página carregar
window.onload = function() {
    carregarDieta();
    document.getElementById('load-more').addEventListener('click', () => {
        limite += 20; // Aumenta o limite em 20 quando o botão é clicado
        filtrarAlimentos(); // Chama novamente a função de filtragem para exibir mais alimentos
    });
}
=======
    // Executar as funções para atualizar a página
    updateDietaInfo();
    updateDayOfWeek();
<<<<<<< HEAD
});
=======
});
>>>>>>> f671fb27031a089c8693405ccba3e92ad870b6ad
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4:Codigo/src/main/resources/public/assets/js/dieta.js
