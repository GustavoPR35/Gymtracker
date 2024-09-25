function deletarFicha(index) {
    let fichas = JSON.parse(localStorage.getItem('fichas')) || [];
    if(index > -1) {
        fichas.splice(index, 1);
        localStorage.setItem('fichas', JSON.stringify(fichas));
        displayFichas();
        alert("Ficha excluida com sucesso!");
    }
}

function displayFichas() {
    const fichas = JSON.parse(localStorage.getItem('fichas')) || [];
    const fichasList = document.getElementById('created-fichas');
    fichasList.innerHTML = ''; 
    if (fichas.length > 0) {
        fichas.forEach((ficha, index) => {
                const nomeFicha = document.createElement('span');
                const fichaButtons = document.createElement('span');
                const fichaInfo = document.createElement('span');
                const fichaDelete = document.createElement('span');
                nomeFicha.innerHTML += `${ficha.nome}`;
                fichaInfo.innerHTML += `<i class="fa-solid fa-circle-info"></i>`;
                fichaInfo.classList.add("ficha-info-btn");
                fichaInfo.addEventListener('click', function() {
                    localStorage.setItem('fichaSelecionada', `${ficha.nome}`);
                    window.location.href = 'cadastro_exercicios.html';
                })
                fichaDelete.innerHTML += `<i class="fa-solid fa-trash"></i>`;
                fichaDelete.classList.add("ficha-delete-btn");
                fichaDelete.addEventListener('click', function() {
                    deletarFicha(index);
                });
                fichaButtons.classList.add("ficha-buttons");
                const fichaDiv = document.createElement('div');
                fichaDiv.setAttribute("id", "loaded-ficha");
                fichaDiv.appendChild(nomeFicha);
                fichaButtons.appendChild(fichaInfo);
                fichaButtons.appendChild(fichaDelete);
                fichaDiv.appendChild(fichaButtons)
                fichasList.appendChild(fichaDiv);
        });
    } else {
        const noFichasPlaceholder = document.createElement('span');
        noFichasPlaceholder.id = "sem-fichas";
        noFichasPlaceholder.textContent = "Nenhuma ficha cadastrada no sistema.";
        fichasList.appendChild(noFichasPlaceholder);
    }
}

document.getElementById('workout-form').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const workoutName = document.getElementById('workout-name').value;
    if (workoutName) {
        let fichas = JSON.parse(localStorage.getItem('fichas')) || []; 
        const newWorkout = {
            nome: workoutName,
            exercicios: {
                "segunda": [],
                "terca": [],
                "quarta": [],
                "quinta": [],
                "sexta": [],
                "sabado": [],
                "domingo": []
            }
        };
        fichas.push(newWorkout); 
        localStorage.setItem('fichas', JSON.stringify(fichas));
        document.getElementById('workout-form').reset();
        exercises = [];
        alert("Ficha salva com sucesso!");
    } else {
        alert("Por favor, preencha todos os campos e adicione pelo menos 2 exercícios.");
    }
    displayFichas();
});

document.addEventListener('DOMContentLoaded', displayFichas);