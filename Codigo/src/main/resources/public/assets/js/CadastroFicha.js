//function deletarFicha(index) {
//    let fichas = JSON.parse(localStorage.getItem('fichas')) || [];
//    if(index > -1) {
//        fichas.splice(index, 1);
//        localStorage.setItem('fichas', JSON.stringify(fichas));
//        displayFichas();
//        alert("Ficha excluida com sucesso!");
//    }
//}

async function getSelecionado(){
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    try {
        const responseSelecionados = await fetch(`/selecionados/get/${usuarioLogado.id}`);
        if (!responseSelecionados.ok) {
            throw new Error("Erro ao obter dados selecionados.");
        }
        const selecionados = await responseSelecionados.json();

        if (selecionados.id_ficha) {
            const responseFicha = await fetch(`/fichas/getFicha/${selecionados.id_ficha}`);
            if (!responseFicha.ok) {
                throw new Error("Erro ao obter a ficha.");
            }
            const ficha = await responseFicha.json();
            return ficha;
        }
    } catch (error) {
        console.error("Erro ao verificar ficha selecionada:", error);
    }
}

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

async function displayFichas() {
    // Verifica se os dados do usuário estão armazenados no localStorage
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (usuarioLogado && usuarioLogado.id) {
        const idUsuario = usuarioLogado.id;

        try {
            // Chama a função para obter a ficha selecionada
            const fichaSelecionada = await getSelecionado(idUsuario);

            // Obter todas as fichas do usuário
            const responseFichas = await fetch(`/fichas/${idUsuario}`);
            if (!responseFichas.ok) {
                throw new Error('Erro ao obter fichas');
            }
            const fichas = await responseFichas.json();

            const fichasList = document.getElementById('created-fichas');
            fichasList.innerHTML = ''; // Limpa a lista de fichas antes de preenchê-la

            // Ordena as fichas para colocar a selecionada no topo, se existir
            fichas.sort((a, b) => {
                if (fichaSelecionada && a.id_ficha === fichaSelecionada.id_ficha) return -1;
                if (fichaSelecionada && b.id_ficha === fichaSelecionada.id_ficha) return 1;
                return 0;
            });

            // Se existirem fichas, adiciona elas à lista
            if (fichas.length > 0) {
                fichas.forEach((ficha) => {
                    const fichaDiv = document.createElement('div');
                    const nomeFicha = document.createElement('span');
                    nomeFicha.innerHTML += `${ficha.nome}`;
                    nomeFicha.classList.add("nome-da-ficha");
                    const radioContainer = document.createElement('span');
                    radioContainer.classList.add('radio-container');
                    const radioButton = document.createElement('input');
                    radioButton.type = 'radio';
                    radioButton.classList.add("ficha-radio");
                    radioButton.name = 'ficha-selecionada';
                    radioButton.id = `ficha-${ficha.id_ficha}`;
                    fichaDiv.setAttribute("id", "loaded-ficha");

                    fichaDiv.addEventListener('click', function() {
                        event.stopPropagation();
                        selecionarFicha(usuarioLogado.id, ficha.id_ficha);
                        displayFichas();

                    fichaDiv.addEventListener('click', function(event) {
                        event.stopPropagation();
                        selecionarFicha(usuarioLogado.id, ficha.id_ficha);
                        displayFichas(); // Atualiza a lista de fichas após a seleção

                    });
                    if (fichaSelecionada && fichaSelecionada.id_ficha === ficha.id_ficha) {
                        radioButton.checked = true;
                        fichaDiv.classList.add("ficha-selecionada");
                    }
                    let fichaDelete = document.createElement('span');
                    if(ficha.id_criador == usuarioLogado.id){
                        fichaDelete.innerHTML = `<i class="fa-solid fa-trash"></i>`;
                        fichaDelete.addEventListener('click', async function(event) {
                            event.stopPropagation(); 
                            await deletarFicha(ficha.id_ficha);
                            displayFichas(); 
                        });
                    } else {
                        fichaDelete.style.display = "hidden";
                    }
                    let fichaSee = document.createElement('span');
                    fichaSee.innerHTML = `<i class="fa-solid fa-eye"></i>`;
                    fichaSee.addEventListener('click', function() {
                        window.location.href = `CadastroExercicio.html?id_ficha=${ficha.id_ficha}`;
                    })
                    radioContainer.style.display = "hidden";
                    radioContainer.appendChild(radioButton);
                    fichaDiv.appendChild(nomeFicha);
                    fichaDiv.appendChild(radioContainer);
                    fichaDiv.appendChild(fichaSee);
                    fichaDiv.appendChild(fichaDelete);
                    fichasList.appendChild(fichaDiv);
                });
            } else {
                const noFichasPlaceholder = document.createElement('span');
                noFichasPlaceholder.id = "sem-fichas";
                noFichasPlaceholder.textContent = "Nenhuma ficha cadastrada no sistema.";
                fichasList.appendChild(noFichasPlaceholder);
            }
        } catch (error) {
            console.error('Erro ao carregar as fichas:', error);
            const fichasList = document.getElementById('created-fichas');
            fichasList.innerHTML = '<span id="sem-fichas">Erro ao carregar fichas.</span>';
        }
    } else {
        console.error('ID do usuário não encontrado');
    }
}

async function selecionarFicha(idUsuario, idFicha) {
    try {
        const response = await fetch('/selecionados/update', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                id_usuario: idUsuario,
                id_ficha: idFicha,
            }),
        });

        if (!response.ok) {
            throw new Error('Erro ao selecionar a ficha.');
        }
        const result = await response.json();
        displayFichas();
    } catch (error) {
        console.error('Erro ao selecionar ficha:', error);
    }
}

async function deletarFicha(id_ficha) {
    try {
        const response = await fetch(`/fichas/${id_ficha}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error('Erro ao deletar ficha');
        }
        alert('Ficha deletada com sucesso');
    } catch (error) {
        console.error('Erro ao deletar ficha:', error);
        alert('Erro ao deletar ficha');
    }
}

document.addEventListener('DOMContentLoaded', async function() {
    // Verifica se os dados do usuário estão armazenados no localStorage
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    const onlyProfissional = document.getElementById('onlyProfissional');
    onlyProfissional.style.display = 'none';
    if(await isProfissional(usuarioLogado.id)){
        onlyProfissional.style.display = 'list-item';
    }

    if (!usuarioLogado) {
        window.href.location = "Home.html";
    }

    // Adiciona um evento de submit ao formulário para enviar os dados ao servidor
    document.getElementById('workout-form').addEventListener('submit', async function(event) {
        event.preventDefault(); // Evita o envio padrão do formulário

        const formData = new FormData(this);
        formData.append("idUsuario", usuarioLogado.id);
        formData.append("idCriador", usuarioLogado.id);

        try {
            const response = await fetch('/fichas', {
                method: 'POST',
                body: new URLSearchParams(formData)
            });
            if (response.ok) {
                displayFichas();
            }
        } catch (error) {
            console.error('Erro:', error);
            const mensagemDiv = document.getElementById('mensagemDiv');
            mensagemDiv.textContent = 'Erro ao salvar a ficha: ' + error.message;
            mensagemDiv.style.color = 'red';
        }
    });
    displayFichas();
});
