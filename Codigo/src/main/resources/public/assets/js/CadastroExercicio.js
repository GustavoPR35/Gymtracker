let fichaSelecionada = null;

function deletarExercicio(index, dia) {
    if (fichaSelecionada && fichaSelecionada.exercicios && fichaSelecionada.exercicios[dia]) {
        if (index > -1 && index < fichaSelecionada.exercicios[dia].length) {
            fichaSelecionada.exercicios[dia].splice(index, 1);
            const fichas = JSON.parse(localStorage.getItem('fichas')) || [];
            const indiceFicha = fichas.findIndex(ficha => ficha.nome === fichaSelecionada.nome);
            if (indiceFicha > -1) {
                fichas[indiceFicha] = fichaSelecionada; // Atualiza a ficha no array
                localStorage.setItem('fichas', JSON.stringify(fichas)); // Salva o array completo
                alert("Exercício excluído com sucesso!");
            }
        } else {
            alert("Índice inválido!");
        }
    } else {
        alert("Não há exercícios para este dia!");
    }
    showExercises();
}

document.addEventListener('DOMContentLoaded', function() {
    showExercises();
});

async function showExercises() {
    const fichaSelecionada = JSON.parse(localStorage.getItem('fichaSelecionada'));

    if (fichaSelecionada && fichaSelecionada.id) {
        const campoFicha = document.getElementById('nome-ficha-input');
        campoFicha.value = fichaSelecionada.nome;

        try {
            const response = await fetch(`/fichas/${fichaSelecionada.id}/exercicios`);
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
                        exercicioNome.innerHTML += exercicio.nome;

                        const exercicioMusculo = document.createElement('span');
                        exercicioMusculo.setAttribute("class", "exerc-musculo");
                        exercicioMusculo.innerHTML += "Músculo: " + exercicio.musculo;

                        const exercicioReps = document.createElement('span');
                        exercicioReps.setAttribute("class", "exerc-reps");
                        exercicioReps.innerHTML += exercicio.reps + " Reps";

                        const exercicioSets = document.createElement('span');
                        exercicioSets.setAttribute("class", "exerc-sets");
                        exercicioSets.innerHTML += exercicio.sets + " Sets";

                        const exercicioObs = document.createElement('span');
                        exercicioObs.setAttribute("class", "exerc-obs");
                        exercicioObs.innerHTML += exercicio.observacoes ? exercicio.observacoes : "Sem observações";

                        const exercicioDelete = document.createElement('span');
                        exercicioDelete.innerHTML += `<i class="fa-solid fa-trash"></i>`;
                        exercicioDelete.classList.add("ficha-delete-btn");
                        exercicioDelete.addEventListener('click', function() {
                            deletarExercicio(index, dia);
                        });

                        exercicioItem.appendChild(exercicioNome);
                        exercicioItem.appendChild(exercicioMusculo);
                        exercicioItem.appendChild(exercicioReps);
                        exercicioItem.appendChild(exercicioSets);
                        exercicioItem.appendChild(exercicioObs);
                        exercicioItem.appendChild(exercicioDelete);
                        divDia.appendChild(exercicioItem);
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
            console.error('Erro:', error);
        }
    } else {
        window.location.href = 'CadastroFicha.html';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const addExerciseBtns = document.querySelectorAll(".add-exercicio-btn");
    addExerciseBtns.forEach(btn => {
        btn.onclick = function() {
            localStorage.setItem("selectedDay", this.getAttribute("data-dia"));
            window.location.href = 'SelecaoExercicio.html';
        }
    });
});

//function carregarFicha(nomeFicha){
//    const fichas = JSON.parse(localStorage.getItem('fichas')) || [];
//    fichaSelecionada = fichas.find(ficha => ficha.nome === nomeFicha);
//    if(!fichaSelecionada)
//        window.location.href = 'CadastroFicha.html';
//    showExercises();
//}

//carregarFicha(localStorage.getItem('fichaSelecionada'))
//document.addEventListener('DOMContentLoaded', showExercises());