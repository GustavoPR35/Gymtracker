let urlParams = new URLSearchParams(window.location.search);
let idFicha = urlParams.get('id_ficha');
let possoEditar = false;
let userIsCreator = false;

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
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

async function deletarFicha() {
    try {
        const response = await fetch(`/fichas/${idFicha}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error('Erro ao deletar ficha');
        }
        alert('Ficha deletada com sucesso');
        if(userIsCreator){
            window.location.href = "CadastroFicha.html";
        } else {
            window.location.href = "ServicosAtuais.html";
        }
    } catch (error) {
        console.error('Erro ao deletar ficha:', error);
        alert('Erro ao deletar ficha');
    }
}

async function showExercises(fichaSelecionada) {
    if (fichaSelecionada != null) {
        const campoFicha = document.getElementById('nome-ficha-div');
        campoFicha.innerText = fichaSelecionada.nome;
        campoFicha.innerHTML += ` <i class="bi bi-pencil-square edit-icon"></i>`;

        const editIcon = campoFicha.querySelector('.edit-icon');
        editIcon.addEventListener('click', function() {
            editarNomeFicha(campoFicha, fichaSelecionada.id_ficha);
        });

        try {
            const response = await fetch(`/fichas/${fichaSelecionada.id_ficha}/exercicios`);
            if (!response.ok) {
                throw new Error('Erro ao obter exercícios');
            }
            const exercicios = await response.json();

            const diasSemana = ['segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado', 'domingo'];
            diasSemana.forEach(dia => {
                const divDia = document.getElementById(dia).querySelector('.exercicios-list');
                divDia.innerHTML = "";
                const exerciciosDoDia = exercicios.filter(exercicio => exercicio.diadasemana.toLowerCase() === dia);
                if (exerciciosDoDia.length > 0) {
                    exerciciosDoDia.forEach((exercicio, index) => {
                        const exercicioItem = document.createElement('div');
                        exercicioItem.setAttribute("id", "div-exercicio");

                        const exercicioNome = document.createElement('span');
                        exercicioNome.setAttribute("class", "exerc-nome");
                        exercicioNome.innerHTML += exercicio.nome + " - " + `<span class="exerc-equipamento">${exercicio.equipamento}</span>`;

                        const exercicioRegiao = document.createElement('span');
                        exercicioRegiao.setAttribute("class", "exerc-regiao");
                        exercicioRegiao.innerHTML += "Região: " + capitalizeFirstLetter(exercicio.regiao);

                        const exercicioReps = document.createElement('span');
                        exercicioReps.setAttribute("class", "exerc-reps");
                        exercicioReps.innerHTML += exercicio.reps + " Reps";

                        const exercicioSets = document.createElement('span');
                        exercicioSets.setAttribute("class", "exerc-sets");
                        exercicioSets.innerHTML += exercicio.sets + " Sets";

                        const exercicioPeso = document.createElement('span');
                        exercicioPeso.setAttribute("class", "exerc-peso");
                        exercicioPeso.innerHTML += exercicio.peso + " Kg";

                        const exercicioObs = document.createElement('span');
                        exercicioObs.setAttribute("class", "exerc-obs");
                        exercicioObs.innerHTML += exercicio.observacoes ? exercicio.observacoes : "Sem observações";

                        const exercicioDelete = document.createElement('span');

                        if(possoEditar){
                            exercicioDelete.innerHTML += `<i class="fa-solid fa-trash"></i>`;
                            exercicioDelete.classList.add("ficha-delete-btn");
                            exercicioDelete.addEventListener('click', async function() {
                                await deletarExercicio(fichaSelecionada.id_ficha, exercicio.id_exercicio, dia);
                                showExercises();
                            });
                        }

                        exercicioItem.appendChild(exercicioNome);
                        exercicioItem.appendChild(exercicioRegiao);
                        exercicioItem.appendChild(exercicioReps);
                        exercicioItem.appendChild(exercicioSets);
                        exercicioItem.appendChild(exercicioPeso);
                        exercicioItem.appendChild(exercicioObs);
                        exercicioItem.appendChild(exercicioDelete);
                        divDia.appendChild(exercicioItem);

                        // Adiciona evento de clique para editar o exercício
                        exercicioItem.addEventListener('click', function() {
                            editarExercicio(exercicioItem, exercicio, fichaSelecionada.id_ficha, dia);
                        });
                    });

                    const lastChildMargin = document.getElementsByClassName("exercicios-list");
                    for (let i = 0; i < lastChildMargin.length; i++) {
                        lastChildMargin[i].setAttribute("id", "lista-exercicio-id");
                    }
                } else {
                    const noExerciseText = document.createElement('div');
                    noExerciseText.textContent = "Nenhum exercício";
                    divDia.appendChild(noExerciseText);
                }
            });
        } catch (error) {
            console.error('Erro ao obter exercícios:', error);
        }
    } else {
        console.log("pio")
    }
}

async function deletarExercicio(id_ficha, id_exercicio, dia_semana) {
    try {
        const response = await fetch(`/fichas/${id_ficha}/exercicios/${id_exercicio}/${dia_semana}`, {
            method: 'DELETE'
        });
        if (!response.ok) {
            throw new Error('Erro ao deletar exercício');
        }
        alert('Exercício deletado com sucesso');
        window.location.reload();
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao deletar exercício');
    }
}

async function salvarExercicio(id_ficha, id_exercicio, dia_semana, reps, sets, peso, observacoes) {
    try {
        const data = {
            reps: reps,
            sets: sets,
            peso: peso,
            observacoes: observacoes
        };
        const response = await fetch(`/fichas/${id_ficha}/exercicios/${id_exercicio}/${dia_semana}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error('Erro ao salvar exercício');
        }
        alert('Exercício salvo com sucesso');
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao salvar exercício');
    }
}

function editarNomeFicha(campoFicha, id_ficha) {
    // Substitui o nome da ficha por um campo de entrada (input)
    const nomeAtual = campoFicha.textContent.trim();
    campoFicha.innerHTML = `<input type="text" id="nome-ficha-input-edit" value="${nomeAtual}"> <button id="salvar-nome-ficha">Salvar</button>`;

    // Adiciona evento de clique ao botão de salvar
    const salvarNomeFichaBtn = document.getElementById('salvar-nome-ficha');
    salvarNomeFichaBtn.addEventListener('click', async function() {
        const novoNome = document.getElementById('nome-ficha-input-edit').value;
        await salvarNomeFicha(id_ficha, novoNome);
        campoFicha.innerHTML = `${novoNome} <i class="bi bi-pencil-square edit-icon"></i>`;
        // Re-adiciona o evento de clique ao ícone de edição
        const editIcon = campoFicha.querySelector('.edit-icon');
        editIcon.addEventListener('click', function() {
            editarNomeFicha(campoFicha, id_ficha);
        });
    });
}

async function salvarNomeFicha(id_ficha, novoNome) {
    try {
        const data = { nome: novoNome };
        const response = await fetch(`/fichas/${id_ficha}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw new Error('Erro ao salvar nome da ficha');
        }
        alert('Nome da ficha salvo com sucesso');
        window.location.reload();
    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao salvar nome da ficha');
    }
}

async function editarExercicio(exercicioItem, exercicio, id_ficha, dia) {

    let fichaSelecionada = null;
    try {
        const response = await fetch(`/fichas/getFicha/${idFicha}`);
        if(!response.ok){
            throw new Error("Erro ao buscar ficha.");
        }
        fichaSelecionada = await response.json();
    } catch (error) {
        console.error("Erro: ", error);
    }

    // Limpa o conteúdo atual
    exercicioItem.innerHTML = '';

    const exercicioNome = document.createElement('span');
    exercicioNome.setAttribute("class", "exerc-nome");
    exercicioNome.innerHTML += exercicio.nome;

    const exercicioRegiao = document.createElement('span');
    exercicioRegiao.setAttribute("class", "exerc-regiao");
    exercicioRegiao.innerHTML += "Região: " + exercicio.regiao;
    let exerciciosReps = document.createElement('span');
    let exerciciosSets = document.createElement('span');
    let exerciciosPeso = document.createElement('span');
    let exercicioObsButton = document.createElement('span');
    let exercicioObsEdit = document.createElement('span');
    if(possoEditar){
        exercicioReps = document.createElement('input');
        exercicioReps.setAttribute("class", "exerc-reps");
        exercicioReps.type = "number";
        exercicioReps.value = exercicio.reps;
        exercicioReps.addEventListener('click', function(event) {
            event.stopPropagation();
        });

        exercicioSets = document.createElement('input');
        exercicioSets.setAttribute("class", "exerc-sets");
        exercicioSets.type = "number";
        exercicioSets.value = exercicio.sets;
        exercicioSets.addEventListener('click', function(event) {
            event.stopPropagation();
        });

        exercicioPeso = document.createElement('input');
        exercicioPeso.setAttribute("class", "exerc-peso");
        exercicioPeso.type = "number";
        exercicioPeso.value = exercicio.peso;
        exercicioPeso.addEventListener('click', function(event) {
            event.stopPropagation();
        });
    } else {
        exercicioReps = document.createElement('span');
        exercicioReps.setAttribute("class", "exerc-reps");
        exercicioReps.innerHTML += exercicio.reps + " Reps";

        exercicioSets = document.createElement('span');
        exercicioSets.setAttribute("class", "exerc-sets");
        exercicioSets.innerHTML += exercicio.sets + " Sets";

        exercicioPeso = document.createElement('span');
        exercicioPeso.setAttribute("class", "exerc-peso");
        exercicioPeso.innerHTML += exercicio.peso + " Kg";
    }
    if(possoEditar && userIsCreator){
        exercicioObsButton = document.createElement('button');
        exercicioObsButton.setAttribute("class", "exerc-obs-button");
        exercicioObsButton.innerHTML = "Ver Observação";
        exercicioObsButton.addEventListener('click', function(event) {
            event.stopPropagation();
            alert(exercicio.observacoes);
        });
        exercicioObsEdit = document.createElement('textarea');
        exercicioObsEdit.setAttribute("class", "exerc-obs-edit");
        exercicioObsEdit.value = exercicio.observacoes;
        exercicioObsEdit.addEventListener('click', function(event) {
            event.stopPropagation();
        });
    } else if (possoEditar && !userIsCreator){ 
        exercicioObsButton = document.createElement('button');
        exercicioObsButton.setAttribute("class", "exerc-obs-button");
        exercicioObsButton.innerHTML = "Ver Observação";
        exercicioObsButton.addEventListener('click', function(event) {
            event.stopPropagation();
            alert(exercicio.observacoes);
        });
        exercicioObsEdit.style.display = "none";
    } else {
        exercicioObsButton.style.display = "none";
        exercicioObsEdit = document.createElement('textarea');
        exercicioObsEdit.setAttribute("class", "exerc-obs-edit");
        exercicioObsEdit.value = exercicio.observacoes;
        exercicioObsEdit.addEventListener('click', function(event) {
            event.stopPropagation();
        });
    }
    const exercicioSave = document.createElement('button');
    exercicioSave.innerHTML = "Salvar";
    if(possoEditar){
        exercicioSave.addEventListener('click', async function(event) {
            event.stopPropagation();
            await salvarExercicio(id_ficha, exercicio.id_exercicio, dia, exercicioReps.value, exercicioSets.value, exercicioPeso.value, exercicioObsEdit.value);
            showExercises(fichaSelecionada);
        });
    } else {
        exercicioSave.addEventListener('click', async function(event) {
            event.stopPropagation();
            await salvarExercicio(id_ficha, exercicio.id_exercicio, dia, exercicio.reps, exercicio.sets, exercicio.peso, exercicioObsEdit.value);
            showExercises(fichaSelecionada);
        });
    }
    exercicioItem.appendChild(exercicioNome);
    exercicioItem.appendChild(exercicioRegiao);
    exercicioItem.appendChild(exercicioReps);
    exercicioItem.appendChild(exercicioSets);
    exercicioItem.appendChild(exercicioPeso);
    exercicioItem.appendChild(exercicioObsButton);
    exercicioItem.appendChild(exercicioObsEdit);
    exercicioItem.appendChild(exercicioSave);
}

document.addEventListener('DOMContentLoaded', async function() {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    const onlyProfissional = document.getElementById('onlyProfissional');
    const removerFichaBtn = document.getElementById('remover-ficha-btn');
    onlyProfissional.style.display = 'none';
    removerFichaBtn.style.display = 'none';
    if(await isProfissional(usuarioLogado.id)){
        onlyProfissional.style.display = 'list-item';
    }
    let fichaSelecionada = null;
    try {
        const response = await fetch(`/fichas/getFicha/${idFicha}`);
        if(!response.ok){
            throw new Error("Erro ao buscar ficha.");
        }
        fichaSelecionada = await response.json();
    } catch (error) {
        console.error("Erro: ", error);
    }
    if(!(fichaSelecionada.id_usuario == usuarioLogado.id || fichaSelecionada.id_criador == usuarioLogado.id)){
        window.location.href = "Home.html";
    }
    if(fichaSelecionada.id_criador == usuarioLogado.id){
        possoEditar = true;
        removerFichaBtn.innerHTML = "Remover Ficha";
        removerFichaBtn.style.display = "flex";
        removerFichaBtn.setAttribute("id", "removerFichaBtn");
    }
    if(fichaSelecionada.id_criador == fichaSelecionada.id_usuario){
        userIsCreator = true;
    }
    if(possoEditar){
        const addExerciseBtns = document.querySelectorAll(".add-exercicio-btn");
        addExerciseBtns.forEach(btn => {
            btn.onclick = function() {
                localStorage.setItem("selectedDay", this.getAttribute("data-dia"));
                window.location.href = `SelecaoExercicio.html?id_ficha=${idFicha}`;
            }
        });
    } else {
        const addExerciseBtns = document.querySelectorAll(".add-exercicio-btn");
        addExerciseBtns.forEach((btn) => {
            btn.style.display = "none";
        });
    }
    await showExercises(fichaSelecionada);
});
