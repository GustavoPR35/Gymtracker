const dias = {
    "domingo": 0,
    "segunda": 1,
    "terca": 2,
    "quarta": 3,
    "quinta": 4,
    "sexta": 5,
    "sabado": 6,
    0: "domingo",
    1: "segunda",
    2: "terca",
    3: "quarta",
    4: "quinta",
    5: "sexta",
    6: "sabado"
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

async function verificarDiasDeTreino(){
   const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
   try {
        // Requisição para obter a seleção do usuário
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
            console.log("Ficha selecionada:", ficha);
            return ficha;
        }
    } catch (error) {
        console.error("Erro ao verificar ficha selecionada:", error);
        alert("Ocorreu um erro ao verificar a ficha selecionada.");
    }
}

async function displayFichaSelecionada() {
    const perfil = JSON.parse(localStorage.getItem('usuarioLogado'));
    const divChangeFicha = document.getElementById('changeFicha');
    const botaoAlterarFicha = document.createElement('button');
    const fichaSelecionada = null;
    try {
        const responseSelecionados = await fetch(`/selecionados/get/${perfil.id}`);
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
            fichaSelecionada = ficha;
        }
    } catch (error) {
        console.error("Erro ao verificar ficha selecionada:", error);
        alert("Ocorreu um erro ao verificar a ficha selecionada.");
    }
    botaoAlterarFicha.innerHTML += `Alterar ficha exibida`;
    botaoAlterarFicha.setAttribute("id", "change-schedule");
    botaoAlterarFicha.onclick = function () {
        window.location.href = 'CadastroFicha.html';
    }
    const nomeDaFichaSelecionada = document.createElement('span');
    if(perfil){
        if(fichaSelecionada){
            nomeDaFichaSelecionada.innerHTML += `Ficha selecionada:<br><span class="ficha-selected">${fichaSelecionada.nome}</span>`;
            nomeDaFichaSelecionada.style.fontWeight = "bold";
        } else {
            nomeDaFichaSelecionada.innerHTML += `Nenhuma ficha selecionada.`;
        }
    }
    divChangeFicha.appendChild(botaoAlterarFicha);
    divChangeFicha.appendChild(nomeDaFichaSelecionada);
}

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

async function displayWorkouts() {
    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
    let fichaSelecionada = null;
    try {
        // Requisição para obter a seleção do usuário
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
            console.log("Ficha selecionada:", ficha);
            fichaSelecionada = ficha;
        }
    } catch (error) {
        console.error("Erro ao verificar ficha selecionada:", error);
        alert("Ocorreu um erro ao verificar a ficha selecionada.");
    }
    let nomeFicha = fichaSelecionada.nome;
    try {
        const response = await fetch(`/fichas/${fichaSelecionada.id}/exercicios`);
        if (!response.ok) {
            throw new Error('Erro ao obter exercícios');
        }
        const exercicios = await response.json();

        const workoutList = document.getElementById('exercises');
        workoutList.innerHTML = '';

        let data = new Date();
        const diasSemana = ['domingo', 'segunda', 'terca', 'quarta', 'quinta', 'sexta', 'sabado'];
        const diaAtual = diasSemana[data.getDay()];

        if (exercicios) {
            const exerciciosDoDia = exercicios.filter(exercicio => exercicio.diadasemana.toLowerCase() === diaAtual);
            if (exerciciosDoDia.length > 0) {
                exerciciosDoDia.forEach(exercicio => {
                    const exerciseItself = document.createElement('span');
                    const exerciseInfoButton = document.createElement('span');

                    exerciseInfoButton.setAttribute("id", "exerc-info-button-span");

                    exerciseItself.innerHTML += 
                    `<span class="exerc-nome">${exercicio.nome} - <span class="exerc-equipamento">${exercicio.equipamento}</span></span><br>
                    <span class="exerc-regiao"> Região: ${capitalizeFirstLetter(exercicio.regiao)}</span><br>
                    <span class="exerc-sets">Sets: ${exercicio.sets}</span> | <span class="exerc-reps"> Reps: ${exercicio.reps}</span><br>
                    <span class="exerc-carga">Carga: ${exercicio.peso} Kg</span><br>
                    <span class="exerc-obs">Ver observações</span>`;
                    exerciseInfoButton.innerHTML += `<a href="InfoExercicio.html?id=${exercicio.id_exercicio}">
                                <i class="fa-solid fa-circle-question" id="question-mark-exercise"></i>
                                </a>`;
                    const exercise = document.createElement('div');
                    exercise.setAttribute("id", "exercise");
                    exercise.appendChild(exerciseItself);
                    exercise.appendChild(exerciseInfoButton);
                    workoutList.appendChild(exercise);

                    const exercObs = exercise.querySelector('.exerc-obs');

                    exercObs.addEventListener('click', function(event) {
                    event.stopPropagation();
                    alert(exercicio.observacoes);
                    });
                });
            } else {
                const noWorkoutPlaceholder = document.createElement('li');
                noWorkoutPlaceholder.style.listStyleType = "none";
                noWorkoutPlaceholder.id = "no-workout-placeholder";
                noWorkoutPlaceholder.textContent = "Nenhum exercício hoje!";
                noWorkoutPlaceholder.style.textAlign = "center";
                workoutList.appendChild(noWorkoutPlaceholder);
            }
        }
    } catch (error) {
        console.error('Erro ao obter exercícios:', error);
    }
}

//function displayIMC() {
//    const peso = document.getElementById('user-weight').textContent.trim();
//    const altura = document.getElementById('user-height').textContent.trim();
//
//    const IMCfield = document.getElementById('user-imc');
//    IMCfield.innerHTML = ''; 
//
//    let weight = parseFloat(peso); // em kg
//    let height = parseFloat(altura); // em metros
//
//    if (isNaN(weight) || isNaN(height)) {
//        IMCfield.innerHTML = 'Valores inválidos';
//        return;
//    }
//
//    // Verificar se altura está em metros, por exemplo, 2.05 metros
//    if (height > 3) { // Considera que uma altura válida não pode ser maior que 3 metros
//        IMCfield.innerHTML = 'Altura inválida';
//        return;
//    }
//
//    // Calcular IMC
//    let IMCCalc = weight / (height * height);
//    IMCfield.innerHTML = IMCCalc.toFixed(2);
//}

function displayDayOfWeek(){
    const todayDate = document.getElementById("today-date");
    const dayOfWeek = document.getElementById("day-of-week");
    let data = new Date();
    dayOfWeek.innerHTML = diasDaSemana[data.getDay()];
    todayDate.innerHTML = data.toLocaleDateString("pt-BR");
}

document.addEventListener('DOMContentLoaded', displayWorkouts);
//document.addEventListener('DOMContentLoaded', displayIMC);
document.addEventListener('DOMContentLoaded', displayFichaSelecionada);
document.addEventListener('DOMContentLoaded', displayDayOfWeek);
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('calendarModal');
    const openModalBtn = document.getElementById('calendario-da-silva');
    const closeModal = document.querySelector('.close');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const monthYearDisplay = document.getElementById('monthYear');
    const calendarDates = document.getElementById('calendarDates');
    let currentDate = new Date();
    openModalBtn.onclick = function() {
        modal.style.display = 'block';
        renderCalendar();
    };
    closeModal.onclick = function() {
        modal.style.display = 'none';
    };
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    };
    prevMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });
    nextMonthBtn.addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });
    function renderCalendar() {
        const month = currentDate.getMonth();
        const year = currentDate.getFullYear();
        monthYearDisplay.textContent = `${getMonthName(month)} ${year}`;
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        calendarDates.innerHTML = '';
        const diasDeTreino = verificarDiasDeTreino();
        const hoje = new Date();
        const diaAtual = hoje.getDate();
        const mesAtual = hoje.getMonth();
        const anoAtual = hoje.getFullYear();
        for (let i = 0; i < firstDay; i++) {
            const emptyDiv = document.createElement('div');
            emptyDiv.classList.add("empty-day");
            calendarDates.appendChild(emptyDiv);
        }
        for (let i = 1; i <= daysInMonth; i++) {
            const dayDiv = document.createElement('div');
            dayDiv.classList.add("day-div");
            dayDiv.textContent = i;
            const dia = new Date(year, month, i);
            const diaSemana = dia.getDay();
            if (i === diaAtual && month === mesAtual && year === anoAtual) {
                dayDiv.classList.add("current-day");
            }
            for (const diaDeTreino of diasDeTreino) {
                if (dias[diaDeTreino] === diaSemana) {
                    dayDiv.classList.add("treino-dia");
                }
            }
            calendarDates.appendChild(dayDiv);
        }
    }
    function getMonthName(monthIndex) {
        const months = [
            'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
            'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
        ];
        return months[monthIndex];
    }
});

document.addEventListener('DOMContentLoaded', async function() {
    // Verifica se os dados do perfil estão armazenados no localStorage
    const perfil = JSON.parse(localStorage.getItem('usuarioLogado'));
    const onlyProfissional = document.getElementById('onlyProfissional');
    onlyProfissional.style.display = 'none';
    if(await isProfissional(perfil.id)){
        onlyProfissional.style.display = 'list-item';
    }
    if (perfil) {
        //const idade = calcularIdade(new Date(perfil.dataNascimento));
        const imc = calcularIMC(perfil.peso, perfil.altura);
        const primeiroNome = perfil.nome.split(' ')[0];
        // Atualiza o conteúdo da página com os dados do perfil
        document.getElementById('user-name').textContent = primeiroNome;
        document.getElementById('user-height').textContent = perfil.altura + ' m';
        document.getElementById('user-weight').textContent = perfil.peso + ' kg';
        //document.getElementById('user-age').textContent = idade + ' anos';
        document.getElementById('user-imc').textContent = isNaN(imc.toFixed(2)) ? "IMC: 0" : "IMC: " + imc.toFixed(2);
    } else {
        document.getElementById('user-weight').textContent = '?? kg';
        document.getElementById('user-height').textContent = '?? m';
        document.getElementById('user-imc').innerHTML = `Pelo visto, você não está logado. Efetue o login clicando <a href="Login.html" id="botao-para-logar">aqui.</a>`;
        let edit_info_btn = document.getElementById('edit-info');
        let edit_diet_btn = document.getElementById('diet-button');
        let change_schedule_btn = document.getElementById('change-schedule');
        let add_schedule_btn = document.getElementById('add-schedule');
        let exercise_list_div = document.getElementById('exercise-list');
        edit_info_btn.onclick = function () {
            window.location.href = 'Login.html';
        }
        edit_diet_btn.onclick = function () {
            window.location.href = 'Login.html';
        }
        change_schedule_btn.onclick = function () {
            window.location.href = 'Login.html';
        }
        add_schedule_btn.onclick = function () {
            window.location.href = 'Login.html';
        }
        exercise_list_div.style.display = 'none';
    }
});

function calcularIdade(dataNascimento) {
    const hoje = new Date();
    let idade = hoje.getFullYear() - dataNascimento.getFullYear();
    const mes = hoje.getMonth() - dataNascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < dataNascimento.getDate())) {
        idade--;
    }
    return idade;
}

function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}