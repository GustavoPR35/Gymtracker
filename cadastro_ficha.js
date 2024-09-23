let exercises = []; 

document.getElementById('add-exercise-btn').addEventListener('click', function() {
    const category = document.getElementById('exercise-category').value;
    const name = document.getElementById('exercise-name').value;
    const weight = document.getElementById('exercise-weight').value;
    const notes = document.getElementById('exercise-notes').value;

    if (category && name && weight) {
        const exercise = { category, name, weight, notes };
        exercises.push(exercise);

        const exerciseList = document.getElementById('added-exercises-list');
        const noExercisePlaceholder = document.getElementById('no-exercise-placeholder');
        if (noExercisePlaceholder) {
            noExercisePlaceholder.remove(); 
        }
        const li = document.createElement('li');
        li.textContent = `${name} (${weight}kg) - ${category}`;
        exerciseList.appendChild(li);

        document.getElementById('exercise-category').value = '';
        document.getElementById('exercise-name').value = '';
        document.getElementById('exercise-weight').value = '';
        document.getElementById('exercise-notes').value = '';
    } else {
        alert("Por favor, preencha os campos obrigatórios de Categoria, Nome e Peso.");
    }
});

document.getElementById('workout-form').addEventListener('submit', function(event) {
    event.preventDefault(); 

    const workoutName = document.getElementById('workout-name').value;
    const workoutDay = document.getElementById('workout-day').value;

    if (workoutName && workoutDay && exercises.length >= 2) {
        let fichas = JSON.parse(localStorage.getItem('fichas')) || []; 

        const newWorkout = {
            nome: workoutName,
            dia: workoutDay,
            exercicios: exercises
        };

        fichas.push(newWorkout); 
        localStorage.setItem('fichas', JSON.stringify(fichas));

        document.getElementById('workout-form').reset();
        exercises = [];

        const exerciseList = document.getElementById('added-exercises-list');
        exerciseList.innerHTML = '<li id="no-exercise-placeholder">Nenhum exercício adicionado.</li>';

        alert("Ficha salva com sucesso!");
    } else {
        alert("Por favor, preencha todos os campos e adicione pelo menos 2 exercícios.");
    }
});