const dias = {
    "domingo": 0,
    "segunda": 1,
    "terca": 2,
    "quarta": 3,
    "quinta": 4,
    "sexta": 5,
    "sabado": 6
};

const diasDaSemana = {
    0: "Domingo",
    1: "Segunda-feira",
    2: "Terça-feira",
    3: "Quarta-feira",
    4: "Quinta-feira",
    5: "Sexta-feira",
    6: "Sábado" 
}

function displayWorkouts() {
    let data = new Date();
    let diaAtual = data.getDay();
    const fichas = JSON.parse(localStorage.getItem('fichas')) || [];
    const workoutList = document.getElementById('exercises');
    workoutList.innerHTML = ''; 
    if (fichas.length > 0) {
        fichas.forEach((ficha, index) => {
            if(dias[ficha.dia] == diaAtual){
                ficha.exercicios.forEach(exercicio => {
                    //vai ter que bolar um jeito do ? ser clicavel e levar pra pagina do exercicio em questao
                    const exerciseItself = document.createElement('span');
                    const exerciseInfoButton = document.createElement('span');
                    exerciseItself.innerHTML += `${exercicio.name} | (${exercicio.reps})<br>Carga: ${exercicio.weight}kg`;
                    exerciseInfoButton.innerHTML += `<i class="fa-solid fa-circle-question"></i>`;
                    const exercise = document.createElement('div');
                    exercise.setAttribute("id", "exercise");
                    exercise.appendChild(exerciseItself);
                    exercise.appendChild(exerciseInfoButton);
                    workoutList.appendChild(exercise);
                });
            }
        });
    } else {
        const noWorkoutPlaceholder = document.createElement('li');
        noWorkoutPlaceholder.id = "no-workout-placeholder";
        noWorkoutPlaceholder.textContent = "Nenhuma ficha cadastrada para hoje!";
        workoutList.appendChild(noWorkoutPlaceholder);
    }
}

function displayIMC(){
    const IMCfield = document.getElementById('user-imc');
    IMCfield.innerHTML = '';
    //implementar pegar dados o usuario pelo json
    let weight = 75; //em kg
    let height = 1.75 * 1.75 //em m;
    let IMCCalc = weight/height;
    IMCfield.innerHTML = IMCCalc.toFixed(2);
}

function displayDayOfWeek(){
    const todayDate = document.getElementById("today-date");
    const dayOfWeek = document.getElementById("day-of-week");
    let data = new Date();
    dayOfWeek.innerHTML = diasDaSemana[data.getDay()];
    todayDate.innerHTML = data.toLocaleDateString("pt-BR");

}

document.addEventListener('DOMContentLoaded', displayWorkouts);
document.addEventListener('DOMContentLoaded', displayIMC);
document.addEventListener('DOMContentLoaded', displayDayOfWeek);