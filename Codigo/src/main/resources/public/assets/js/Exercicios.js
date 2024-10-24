document.addEventListener('DOMContentLoaded', function() {
    fetch('/exercicios')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao obter exercícios');
            }
            return response.json();
        })
        .then(exercicios => {
            console.log(exercicios); // Exibe a lista de exercícios no console
            // Chama a função para criar o formulário de exercícios
            criarFormularioExercicios(exercicios);
        })
        .catch(error => {
            console.error('Erro:', error);
        });
});

function criarFormularioExercicios(exercicios) {
    const formExercicios = document.getElementById('form-exercicios');
    const divExercicios = formExercicios.querySelector('.exercicios');
    divExercicios.innerHTML = ''; // Limpa qualquer conteúdo existente

    exercicios.forEach(exercicio => {
        const label = document.createElement('label');
        label.className = 'exercicio';

        const input = document.createElement('input');
        input.type = 'checkbox';
        input.name = 'exercicios';
        input.value = exercicio.id;

        const span = document.createElement('span');
        span.className = 'exercicio-nome';
        span.textContent = exercicio.nome;

        const spanInfo = document.createElement('span');
        spanInfo.className = 'exercicio-info';
        spanInfo.innerHTML = `<a href="InfoExercicio.html?id=${exercicio.id}">
                                <i class="fa-solid fa-circle-question"></i>
                                </a>`;

        const container = document.createElement('div');
        container.className = 'exercicio-container';
        container.appendChild(span);
        container.appendChild(spanInfo);

        // Adiciona um evento para mudar a cor da fonte quando o checkbox for marcado/desmarcado
        input.addEventListener('change', function() {
            if (input.checked) {
                label.classList.add('checked');
            } else {
                label.classList.remove('checked');
            }
        });

        label.appendChild(input);
        label.appendChild(container);
        divExercicios.appendChild(label);
    });
}