let alimentosOriginais = [];
let possoEditar = false;
let userIsCreator = false;

// Função para pegar o ID da dieta da URL
function getDietaId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

async function isProfissional(userId){
    try {
        const response = await fetch(`/profissional/${userId}`)
        if(response.ok){
            return true
        } 
        return false;
    } catch (error) {
        console.error("Erro: ", error);
        return false;
    }
}

function adicionarAlimento(idAlimento, quantidade) {
    const idDieta = getDietaId(); // Supondo que você armazena o ID da dieta no localStorage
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
        atualizarMacros(idDieta);
        listarAlimentosDaDieta();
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
            //let caloriasTotal = Math.round(dieta.caloriasTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let carboTotal = Math.round(dieta.carboTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let proteinaTotal = Math.round(dieta.proteinaTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let gorduraTotal = Math.round(dieta.gorduraTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let caloriasTotal = (carboTotal * 4) + (proteinaTotal * 4) + (gorduraTotal * 9);
            document.querySelector('h1').innerText = dieta.nome;
            document.title = dieta.nome + " - Gymtracker";
            document.getElementById('carbs-value').innerText = carboTotal + " g";
            document.getElementById('proteins-value').innerText = proteinaTotal + " g";
            document.getElementById('fats-value').innerText = gorduraTotal + " g";

            /* CALCULO PRAS BARRA DE PORTENCAGEM */
            let porcentagemCarbo = ((carboTotal * 4) / caloriasTotal) * 100;
            let porcentagemProteina = ((proteinaTotal * 4) / caloriasTotal) * 100;
            let porcentagemGordura = ((gorduraTotal * 9) / caloriasTotal) * 100;

            document.getElementById('porcentagemCarb').style.width = porcentagemCarbo + "%";
            document.getElementById('porcentagemProteina').style.width = porcentagemProteina + "%";
            document.getElementById('porcentagemGordura').style.width = porcentagemGordura + "%";

            if (caloriasTotal == 0) {
                document.getElementById('visualPorcentagemCarb').innerText = "0%";
                document.getElementById('visualPorcentagemProteina').innerText =  "0%";
                document.getElementById('visualPorcentagemGordura').innerText =  "0%";
            } else {
                document.getElementById('visualPorcentagemCarb').innerText = porcentagemCarbo.toFixed(2) + "%";
                document.getElementById('visualPorcentagemProteina').innerText =  porcentagemProteina.toFixed(2) + "%";
                document.getElementById('visualPorcentagemGordura').innerText =  porcentagemGordura.toFixed(2) + "%";
            }

        } else {
            console.error('Erro ao carregar dieta:', response.statusText);
        }
    } catch (error) {
        console.error('Erro ao fazer requisição:', error);
    }
}
async function carregarAlimentosDoBanco() {
    try {
        const response = await fetch('/alimentos'); // O endpoint que retorna a lista de alimentos
        const alimentos = await response.json();
        alimentosOriginais = alimentos;
        // Preencher a lista de alimentos
        const listaAlimentos = document.getElementById('lista-alimentos');
        listaAlimentos.innerHTML = ''; // Limpa a lista
        alimentos.forEach(alimento => {
            const li = document.createElement('li');
            li.textContent = alimento.nome; 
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
function filtrarAlimentos() {
    const inputSearch = document.getElementById('pesquisa-alimento');
    const listaAlimentos = document.getElementById('lista-alimentos');
    inputSearch.addEventListener('input', () => { 
        const filtro = inputSearch.value.toLowerCase();
        listaAlimentos.innerHTML = '';
        const alimentosFiltrados = alimentosOriginais.filter(alimento => 
            alimento.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(filtro)
        );
        alimentosFiltrados.forEach(alimento => {
            const li = document.createElement('li');
            li.textContent = alimento.nome;
            li.setAttribute('data-id', alimento.id);
            li.onclick = function() {
                selecionarAlimento(alimento.id, alimento.nome);
            };
            listaAlimentos.appendChild(li);
        });
    });
}
function removerAlimentoDaDieta(idAlimento) {
    const idDieta = getDietaId(); // Pega o ID da dieta do localStorage
    fetch('/dieta/alimento/remover', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: idAlimento })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data.mensagem);
        atualizarMacros(idDieta);
        listarAlimentosDaDieta();
    })
    .catch(error => {
        console.error('Erro:', error);
    });
}
async function listarAlimentosDaDieta() {
    const idDieta = getDietaId(); // Pega o ID da dieta do localStorage
    try {
        const response = await fetch(`/dieta/alimento?id_dieta=${idDieta}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
            }
        });
        if (response.ok) {
            const alimentos = await response.json();
            exibirAlimentosDaDieta(alimentos);
        } else {
            const result = await response.text(); // Para depuração
            console.error('Erro na resposta:', result);
            alert('Erro ao buscar alimentos da dieta.');
        }
    } catch (error) {
        alert('Erro ao buscar alimentos: ' + error.message);
    }
}
function exibirAlimentosDaDieta(alimentos) {
    const listaAlimentos = document.getElementById("lista-alimentos-dieta");
    if(alimentos.length > 0){
        listaAlimentos.innerHTML = "";
        alimentos.forEach(alimento => {
            // Cria um item de lista para cada alimento
            const itemAlimento = document.createElement("li");
            const quantidadeHTML = possoEditar
            ? `<input type="number" value="${alimento.quantidade}" min="1" data-id="${alimento.id}" onchange="atualizarQuantidade(this)"> gramas`
            : `${alimento.quantidade} gramas`;
            // Exibe o nome do alimento e a quantidade
            itemAlimento.innerHTML = `
                <div id="alimento-item">
                    <div id="nome-do-alimento">${alimento.nome}</div>
                    <div id="quantidade-do-alimento">
                        Quantidade: ${quantidadeHTML}
                    </div>
                    ${possoEditar ? `
                    <div id="icon-excluir-alimento">
                        <i class="fa-solid fa-trash" onclick="removerAlimentoDaDieta(${alimento.id})"></i>
                    </div>` : ""}
                </div>
            `;
            listaAlimentos.appendChild(itemAlimento);
        });
    } else {
        listaAlimentos.innerHTML = "Nenhum alimento adicionado na dieta.";
    }
}
function atualizarQuantidade(element) {
    const idAlimento = element.getAttribute("data-id");
    const novaQuantidade = element.value;
    fetch(`/dieta/alimento/atualizar`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: idAlimento,
            quantidade: novaQuantidade
        })
    })
    .then(response => response.json())
    .then(data => {
        if (data.mensagem) {
            alert(data.mensagem);
            atualizarMacros(getDietaId());
        }
    })
    .catch(error => {
        console.error('Erro ao atualizar quantidade:', error);
    });
}
async function atualizarMacros(idDieta) {
    try {
        const response = await fetch(`/dieta/atualizarMacros`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id_dieta: idDieta
            })
        });
        if (response.ok) {
            const dieta = await response.json();
            //let caloriasTotal = Math.round(dieta.caloriasTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let carboTotal = Math.round(dieta.carboTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let proteinaTotal = Math.round(dieta.proteinaTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let gorduraTotal = Math.round(dieta.gorduraTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let caloriasTotal = (carboTotal * 4) + (proteinaTotal * 4) + (gorduraTotal * 9);
            document.getElementById('total-calorias').innerText = caloriasTotal.toFixed(2) + " kcal";
            document.getElementById('carbs-value').innerText = carboTotal + " g";
            document.getElementById('proteins-value').innerText = proteinaTotal + " g";
            document.getElementById('fats-value').innerText = gorduraTotal + " g";

            /* CALCULO PRAS BARRA DE PORTENCAGEM */
            let porcentagemCarbo = ((carboTotal * 4) / caloriasTotal) * 100;
            let porcentagemProteina = ((proteinaTotal * 4) / caloriasTotal) * 100;
            let porcentagemGordura = ((gorduraTotal * 9) / caloriasTotal) * 100;

            document.getElementById('porcentagemCarb').style.width = porcentagemCarbo + "%";
            document.getElementById('porcentagemProteina').style.width = porcentagemProteina + "%";
            document.getElementById('porcentagemGordura').style.width = porcentagemGordura + "%";

            if (caloriasTotal == 0) {
                document.getElementById('visualPorcentagemCarb').innerText = "0%";
                document.getElementById('visualPorcentagemProteina').innerText =  "0%";
                document.getElementById('visualPorcentagemGordura').innerText =  "0%";
            } else {
                document.getElementById('visualPorcentagemCarb').innerText = porcentagemCarbo.toFixed(2) + "%";
                document.getElementById('visualPorcentagemProteina').innerText =  porcentagemProteina.toFixed(2) + "%";
                document.getElementById('visualPorcentagemGordura').innerText =  porcentagemGordura.toFixed(2) + "%";
            }
        } else {
            console.error('Erro ao atualizar os macros');
        }
    } catch (error) {
        console.error('Erro na requisição:', error);
    }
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
    carregarAlimentosDoBanco();
}
  
  // Fecha o modal
function fecharModal() {
    document.getElementById("modal-alimentos").style.display = "none";
    document.getElementById("pesquisa-alimento").value = "";
}
 
function removerDieta(){
    let dietaId = getDietaId();
    let qtdAlimentos = 0;
    fetch(`/dieta/alimento/quantidade/${dietaId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    }).then(response => {
        if(!response.ok) {
            throw new Error("Erro ao contar alimentos");
        }
        return response.json();
    }).then(data => {
        qtdAlimentos = data;
        if(qtdAlimentos > 0){
            fetch(`/dieta/alimento/removerAll/${dietaId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            }).catch(error => console.error('Erro: ', error));
        }
        fetch(`/dieta/${dietaId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            }
        }).then(response => {
            if(response.ok) {
                alert("Dieta removida com sucesso");
                if(userIsCreator){
                    window.location.href = "SelecaoDieta.html";
                } else {
                    window.location.href = "ServicosAtuais.html";
                }
            } else {
                console.log("Erro ao remover a dieta");
            }
        }).catch(error => console.error('Erro: ', error));
    }).catch(error => {
        console.error("Erro: ", error);
    })
}

window.onclick = function(event) {
    if (event.target == document.getElementById("modal-alimentos")) {
        fecharModal();
    }
}

document.addEventListener('DOMContentLoaded', async function () {
    let usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    let idDieta = getDietaId();
    let dietaSelecionada = null;
    let backButton = document.getElementsByClassName("back-button");
    let scanBtn = document.getElementById("scan-label");
    let addAlimento = document.getElementById("add-alimento");
    let removerBtn = document.getElementById("remover-dieta");
    scanBtn.style.display = "none";
    addAlimento.style.display = "none";
    removerBtn.style.display = "none";
    if (!usuarioLogado) {
        window.location.href = "Login.html";
        return;
    }
    try {
        const response = await fetch(`/dieta/${idDieta}`);
        if(!response.ok){
            throw new Error("Erro ao buscar dieta.");
        }
        dietaSelecionada = await response.json();
    } catch (error) {
        console.error("Erro: ", error);
    }
    if(!(dietaSelecionada.idUsuario == usuarioLogado.id || dietaSelecionada.id_criador == usuarioLogado.id)){
        window.location.href = "Home.html";
    }
    if(dietaSelecionada.idUsuario == dietaSelecionada.id_criador){
        userIsCreator = true;
    }
    if(dietaSelecionada.id_criador == usuarioLogado.id){
        possoEditar = true;
        scanBtn.style.display = "block";
        addAlimento.style.display = "block";
        removerBtn.style.display = "block";
    }
    if(await isProfissional(usuarioLogado.id) && dietaSelecionada.idUsuario != usuarioLogado.id){
        backButton[0].onclick = function() {
            window.location.href = "ServicosAtuais.html";
        };
    } else {
        backButton[0].onclick = function() {
            window.location.href = "SelecaoDieta.html";
        };
    }
    atualizarMacros(getDietaId());
    carregarDieta();
    listarAlimentosDaDieta();
})