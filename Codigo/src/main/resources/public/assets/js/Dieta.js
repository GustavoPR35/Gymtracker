


let alimentosOriginais = [];
let possoEditar = false;

console.log('Dieta.js carregado');
// Função para pegar o ID da dieta da URL
function getDietaId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

function adicionarAlimento(idAlimento, quantidade) {
    const idDieta = getDietaId()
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
            let carboTotal = Math.round(dieta.carboTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let proteinaTotal = Math.round(dieta.proteinaTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let gorduraTotal = Math.round(dieta.gorduraTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            document.querySelector('h1').innerText = dieta.nome;
            document.title = dieta.nome + " - Gymtracker";
            document.getElementById('carbs-value').innerText = carboTotal + " g";
            document.getElementById('proteins-value').innerText = proteinaTotal + " g";
            document.getElementById('fats-value').innerText = gorduraTotal + " g";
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
            let caloriasTotal = Math.round(dieta.caloriasTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let carboTotal = Math.round(dieta.carboTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let proteinaTotal = Math.round(dieta.proteinaTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            let gorduraTotal = Math.round(dieta.gorduraTotal * Math.pow(10, 2)) / Math.pow(10, 2);
            document.getElementById('total-calorias').innerText = caloriasTotal + " kcal";
            document.getElementById('carbs-value').innerText = carboTotal + " g";
            document.getElementById('proteins-value').innerText = proteinaTotal + " g";
            document.getElementById('fats-value').innerText = gorduraTotal + " g";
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
                window.location.href = "SelecaoDieta.html";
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
    if(dietaSelecionada.id_criador == usuarioLogado.id){
        possoEditar = true;
        scanBtn.style.display = "block";
        addAlimento.style.display = "block";
        removerBtn.style.display = "block";
    }
    atualizarMacros(getDietaId());
    carregarDieta();
    listarAlimentosDaDieta();
})

document.addEventListener('DOMContentLoaded', () => {
    // Seleciona o botão e o modal
    const scanButton = document.getElementById('scan-label');
    const modal = document.getElementById('modal-escanear-rotulo');
    const closeModal = document.getElementById('close-escanear');

    // Abre o modal ao clicar no botão "Escanear Rótulo"
    scanButton.addEventListener('click', () => {
        modal.style.display = 'block';
    });

    // Fecha o modal ao clicar no botão "x"
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Fecha o modal ao clicar fora do conteúdo
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

//Enviando imagem para api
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

// Função para mostrar o segundo modal de escolha do modo de imagem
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

// Fecha o modal de seleção de imagem
document.getElementById('close-imagem').addEventListener('click', () => {
    document.getElementById('modal-selecao-imagem').style.display = 'none';
});

// Atualize a função selecionarOpcao para abrir o próximo modal
function selecionarOpcao(tipo) {
    document.getElementById('modal-escanear-rotulo').style.display = 'none';
    mostrarModalImagem(); // Abre o próximo modal
}

function fecharModalSelecaoImagem() {
    const modalSelecaoImagem = document.getElementById('modal-selecao-imagem');
    if (modalSelecaoImagem) {
        modalSelecaoImagem.style.display = 'none';
    }
}


// Função para abrir a galeria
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

// Exemplo de uso no fluxo:
async function handleProcessarImagem(tipoImagem) {
    // Aqui você obtém o blob da imagem (a partir da câmera ou galeria)
    const imagemBlob = await obterBlobDaImagem(); // Crie essa função para capturar o blob
    const resultado = await enviarImagemParaBackend(imagemBlob, tipoImagem);
    console.log('Resultado da IA:', resultado);

    // Atualize a interface com os resultados
    if (resultado) {
        if (resultado.nome) {
            alert(`Nome do produto: ${resultado.nome}`);
        }
        if (resultado.tabela) {
            alert(`Tabela nutricional: ${JSON.stringify(resultado.tabela)}`);
        }
    }
}

// Função para capturar o tipo selecionado e enviar para o backend
async function processarImagem(tipoImagem, linkImagem) {
    try {
        console.log('Processando imagem do tipo:', tipoImagem);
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

// Adicionar ao modal de seleção do tipo
function selecionarTipo(tipoImagem) {
    fecharModalSelecaoImagem();
    processarImagem(tipoImagem); // Passa o tipo selecionado
}

async function obterBlobDaImagem() {
    return new Promise((resolve, reject) => {
        // Verifica se o modal da câmera está ativo e capturou imagem
        const cameraVideo = document.getElementById('camera-video');
        if (cameraVideo && cameraVideo.srcObject) {
            try {
                const canvas = document.createElement('canvas');
                canvas.width = cameraVideo.videoWidth;
                canvas.height = cameraVideo.videoHeight;
                canvas.getContext('2d').drawImage(cameraVideo, 0, 0, canvas.width, canvas.height);

                const dataUrl = canvas.toDataURL('image/png');
                const blob = new Blob([dataUrl.split(',')[1]], { type: 'image/png' });
                console.log('Blob da imagem:', blob);
                resolve(blob); // Retorna o blob da câmera
            } catch (error) {
                reject('Erro ao capturar a imagem da câmera: ' + error.message);
            }
        }

        // Verifica se um arquivo foi selecionado no gerenciador de arquivos
        const input = document.querySelector('input[type="file"]');
        console.log(input);
        if (input && input.files && input.files.length > 0) {
            resolve(input.files[0]); // Retorna o blob da galeria
        }

        reject('Nenhuma imagem encontrada para processar.');
    });
}

async function testarImagemEstatica() {
    const tipoImagem = 'alimento'; // Altere para 'alimento_e_tabela' ou 'tabela' se necessário
    const caminhoImagem = '/assets/images/teste.png'; // Substitua por uma imagem real
    
    // Faça uma requisição ao backend com a imagem estática
    try {
        const response = await fetch('/ia/processarImagem', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ caminho: caminhoImagem, tipo: tipoImagem }),
        });

        if (response.ok) {
            const resultado = await response.json();
            console.log('Resultado do backend:', resultado);

            // Atualize a interface com os resultados da IA
            alert(`Nome: ${resultado.nome || 'Não reconhecido'}\nTabela: ${JSON.stringify(resultado.tabela)}`);
        } else {
            console.error('Erro ao processar a imagem:', await response.text());
        }
    } catch (error) {
        console.error('Erro durante o processamento:', error);
    }
}

// Chame a função para testar o fluxo com uma imagem estática
testarImagemEstatica();

