function displayWorkouts() {
    const fichas = JSON.parse(localStorage.getItem('fichas')) || [];
    const workoutList = document.getElementById('workout-list');
    workoutList.innerHTML = ''; 

    if (fichas.length > 0) {
        fichas.forEach((ficha, index) => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>${ficha.nome}</strong> - ${ficha.dia}<br>`;
            
            ficha.exercicios.forEach(exercicio => {
                li.innerHTML += `${exercicio.name} (${exercicio.weight}kg) - ${exercicio.category}<br>`;
            });

            workoutList.appendChild(li);
        });
    } else {
        const noWorkoutPlaceholder = document.createElement('li');
        noWorkoutPlaceholder.id = "no-workout-placeholder";
        noWorkoutPlaceholder.textContent = "Nenhuma ficha cadastrada.";
        workoutList.appendChild(noWorkoutPlaceholder);
    }
}

document.addEventListener('DOMContentLoaded', displayWorkouts);