const dias = {
    "domingo": 0,
    "segunda": 1,
    "terca": 2,
    "quarta": 3,
    "quinta": 4,
    "sexta": 5,
    "sabado": 6
};

function displayWorkouts() {
    let data = new Date();
    let diaAtual = data.getDay();
    const fichas = JSON.parse(localStorage.getItem('fichas')) || [];
    const workoutList = document.getElementById('exercises');
    workoutList.innerHTML = ''; 
    if (fichas.length > 0) {
        fichas.forEach((ficha, index) => {
            if(dias[ficha.dia] == diaAtual){
                const li = document.createElement('li');
                li.innerHTML = `<strong>${ficha.nome}</strong> - ${ficha.dia}<br>`;
                
                ficha.exercicios.forEach(exercicio => {
                    li.innerHTML += `${exercicio.name} (${exercicio.weight}kg) - ${exercicio.category}<br>`;
                });

                workoutList.appendChild(li);
            }
        });
    } else {
        const noWorkoutPlaceholder = document.createElement('li');
        noWorkoutPlaceholder.id = "no-workout-placeholder";
        noWorkoutPlaceholder.textContent = "Nenhuma ficha cadastrada.";
        workoutList.appendChild(noWorkoutPlaceholder);
    }
}

document.addEventListener('DOMContentLoaded', displayWorkouts);