//function deletarFicha(index) {
//    let fichas = JSON.parse(localStorage.getItem('fichas')) || [];
//    if(index > -1) {
//        fichas.splice(index, 1);
//        localStorage.setItem('fichas', JSON.stringify(fichas));
//        displayFichas();
//        alert("Ficha excluida com sucesso!");
//    }
//}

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

function displayFichas() {
    // Verifica se os dados do usuário estão armazenados no localStorage
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (usuarioLogado && usuarioLogado.id) {
        const idUsuario = usuarioLogado.id;

        fetch(`/fichas/${idUsuario}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao obter fichas');
                }
                return response.json(); // Converte a resposta JSON em um objeto JavaScript
            })
            .then(fichas => {
                const fichasList = document.getElementById('created-fichas');
                fichasList.innerHTML = ''; 
                if (fichas.length > 0) {
                    fichas.forEach((ficha, index) => {
                        const nomeFicha = document.createElement('span');
                        const fichaButtons = document.createElement('span');
                        nomeFicha.innerHTML += `${ficha.nome}`;
                        nomeFicha.classList.add("nome-da-ficha");
                        fichaButtons.classList.add("ficha-buttons");
                        const fichaDiv = document.createElement('div');
                        fichaDiv.setAttribute("id", "loaded-ficha");
                        fichaDiv.addEventListener('click', function() {
                            // Armazena a ficha selecionada no localStorage com nome e id
                            localStorage.setItem('fichaSelecionada', JSON.stringify({ id: ficha.id_ficha, nome: ficha.nome }));
                            window.location.href = `CadastroExercicio.html?id_ficha=${ficha.id_ficha}`;
                        });

                        const fichaDelete = document.createElement('span');
                        fichaDelete.innerHTML += `<i class="fa-solid fa-trash"></i>`;
                        fichaDelete.addEventListener('click', async function(event) {
                            event.stopPropagation(); // Impede que o clique no ícone de lixeira acione o clique na div da ficha
                            await deletarFicha(ficha.id_ficha);
                            displayFichas(); // Atualiza a lista de fichas após a exclusão
                        });

                        fichaDiv.appendChild(nomeFicha);
                        fichaDiv.appendChild(fichaButtons);
                        fichaDiv.appendChild(fichaDelete);
                        fichasList.appendChild(fichaDiv);
                    });
                } else {
                    const noFichasPlaceholder = document.createElement('span');
                    noFichasPlaceholder.id = "sem-fichas";
                    noFichasPlaceholder.textContent = "Nenhuma ficha cadastrada no sistema.";
                    fichasList.appendChild(noFichasPlaceholder);
                }
            })
            .catch(error => {
                console.error('Erro:', error);
                const fichasList = document.getElementById('created-fichas');
                fichasList.innerHTML = '<span id="sem-fichas">Erro ao carregar fichas.</span>';
            });
    } else {
        console.error('ID do usuário não encontrado no localStorage');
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

            const data = await response.json();
            const mensagemDiv = document.getElementById('mensagemDiv');

            if (response.ok) {
                mensagemDiv.textContent = data.mensagem;
                mensagemDiv.style.color = 'rgb(0, 204, 0)';
            } else {
                mensagemDiv.textContent = data.mensagem;
                mensagemDiv.style.color = 'red';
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