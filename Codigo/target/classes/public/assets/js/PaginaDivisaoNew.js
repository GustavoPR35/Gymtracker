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
        span.textContent = exercicio.nome;

        label.appendChild(input);
        label.appendChild(span);
        divExercicios.appendChild(label);
    });
}