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

function mostrarModalImagem() {
    const modalImagem = document.getElementById('modal-selecao-imagem');
    modalImagem.style.display = 'block';
    // Fecha o modal ao clicar fora
    window.addEventListener('click', (event) => {
        if (event.target === modalImagem) {
            modalImagem.style.display = 'none';
        }
    });
}

async function abrirGaleria() {
    document.getElementById('modal-selecao-imagem').style.display = 'none';
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async (event) => {
        const file = event.target.files[0];
        if (file) {
            let url = await enviarImgParaAPI(file);
            await processarImagem('alimento', url); // Processa a imagem escolhida
        }
    };
    input.click();
}

const cameraElement = document.getElementById('camera-modal');
if (cameraElement) {
    cameraElement.parentNode.removeChild(cameraElement);
}

async function enviarImgParaAPI(imagem) {
    const formData = new FormData();
    formData.append('image', imagem);
    const response = await fetch('https://api.imgbb.com/1/upload?key=d40dec01f29b3e891bdcb3fc528e2c6e', {
        method: 'POST',
        body: formData
    });
    const data = await response.json();
    return data.data.url;
}

// Função para abrir a câmera
function abrirCamera() {
    document.getElementById('modal-selecao-imagem').style.display = 'none';
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then((stream) => {
                // Cria um modal em tela cheia para a câmera
                const cameraModal = document.createElement('div');
                cameraModal.id = 'camera-modal';
                cameraModal.innerHTML = `
                    <div class="camera-fullscreen">
                        <span class="close" id="close-camera-modal">&times;</span>
                        <video id="camera-video" autoplay></video>
                        <button id="capture-photo" class="capture-button">Tirar Foto</button>
                    </div>
                `;
                document.body.appendChild(cameraModal);
                const video = document.getElementById('camera-video');
                video.srcObject = stream;
                // Função para fechar o modal da câmera
                const fecharCamera = () => {
                    // Para o fluxo da câmera
                    stream.getTracks().forEach((track) => track.stop());
                    // Força a remoção do modal e do vídeo
                    if (cameraModal) {
                        cameraModal.remove();
                    }
                    const cameraElement = document.getElementById('camera-modal');
                    if (cameraElement) {
                        cameraElement.parentNode.removeChild(cameraElement);
                    }
                };
                // Fecha o modal da câmera ao clicar no "X"
                document.getElementById('close-camera-modal').addEventListener('click', fecharCamera);
                // Evento para capturar a foto
                document.getElementById('capture-photo').addEventListener('click', async () => {
                    try {
                        // Cria um canvas para capturar a imagem do vídeo
                        const canvas = document.createElement('canvas');
                        canvas.width = video.videoWidth;
                        canvas.height = video.videoHeight;
                        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
                        // Converte a imagem capturada para um Blob
                        const dataUrl = canvas.toDataURL('image/png');
                        const blob = await (await fetch(dataUrl)).blob();
                        // Fecha a tela da câmera imediatamente após capturar a foto
                        fecharCamera();
                        // Envia a imagem capturada para processamento (executa em segundo plano)
                        processImage(blob).catch((error) => {
                            console.error('Erro ao processar a imagem:', error);
                            alert('Erro ao processar a imagem.');
                        });
                    } catch (error) {
                        alert('Erro ao capturar a foto: ' + error.message);
                        fecharCamera(); // Fecha a câmera mesmo em caso de erro
                    }
                });
            })
            .catch((error) => {
                alert('Erro ao acessar a câmera: ' + error.message);
            });
    } else {
        alert('Câmera não disponível no dispositivo.');
    }
}

async function enviarImagemParaBackend(imagemBlob, tipoImagem) {
    try {
        const formData = new FormData();
        formData.append('imagem', imagemBlob);
        formData.append('tipoImagem', tipoImagem);
        let imgData = new URLSearchParams(formData);

        // Enviar imagem para o backend
        const response = await fetch('/IA/analisarTabelaNutri', {
            method: 'POST',
            body: imgData,
        });
        if (!response.ok) {
            throw new Error(`Erro ao processar imagem no backend: ${response.statusText}`);
        }

        // Obter o resultado da análise
        const resultado = await response.json();
        console.log('Resultado do backend:', resultado);

        // Solicitar ao usuário o nome do alimento
        const inputUsuario = prompt("Qual o nome do alimento?");
        if (!inputUsuario) {
            throw new Error("Nome do alimento não fornecido.");
        }

        // Criar o objeto do alimento
        const formAlimento = {
            nome: inputUsuario,
            calorias: parseInt(resultado.calorias),
            carboidratos: parseFloat(resultado.carboidratos),
            proteinas: parseFloat(resultado.proteinas),
            gordura: parseFloat(resultado.gordura),
        };

        // Enviar os dados do alimento para o backend
        const alimentoResponse = await fetch("/alimentos/adicionar", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formAlimento),
        });

        if (!alimentoResponse.ok) {
            throw new Error("Erro ao adicionar alimento.");
        }

        const resposta = await alimentoResponse.json();

        // Solicitar ao usuário a quantidade desejada
        const quantidade = prompt("Digite a quantidade desejada:");
        if (!quantidade || isNaN(quantidade)) {
            throw new Error("Quantidade inválida fornecida.");
        }

        // Adicionar alimento com a quantidade fornecida
        await adicionarAlimento(resposta.id, quantidade);

        alert("Alimento adicionado com sucesso!");
        return resultado;
    } catch (error) {
        console.error('Erro ao enviar a imagem:', error);
        alert('Erro ao processar a imagem no backend.');
    }
}

// Atualize a função selecionarOpcao para abrir o próximo modal
function selecionarOpcao(tipo) {
    document.getElementById('modal-escanear-rotulo').style.display = 'none';
    mostrarModalImagem(); // Abre o próximo modal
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

async function processarImagem(tipoImagem, linkImagem) {
    try {
        //console.log('Processando imagem do tipo:', tipoImagem);
        // Aqui, obtenha o Blob da imagem capturada pela câmera ou gerenciador de arquivos
        // const imagemBlob = await obterBlobDaImagem(); // Essa função pega da câmera ou galeria
        // Envie a imagem e o tipo para o backend
        const resultado = await enviarImagemParaBackend(linkImagem, tipoImagem);

        // Exiba o resultado na interface
        if (resultado) {
            if (resultado.nome) {
                alert(`Nome do produto: ${resultado.nome}`);
            }
            if (resultado.tabela) {
                alert(`Tabela nutricional: ${JSON.stringify(resultado.tabela)}`);
            }
        }
    } catch (error) {
        console.error('Erro ao processar a imagem:', error);
        alert('Erro ao processar a imagem.');
    }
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
    const scanButton = document.getElementById('scan-label');
    const modal = document.getElementById('modal-escanear-rotulo');
    const closeModal = document.getElementById('close-escanear');
    scanButton.addEventListener('click', () => {
        modal.style.display = 'block';
    });
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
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
