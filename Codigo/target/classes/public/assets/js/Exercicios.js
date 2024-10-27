const divisoes = {
    0: 'peitoral',
    1: 'costas',
    2: 'pernas',
    3: 'bracos',
    4: 'ombros',
    5: 'abdomen'
};

function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const divisao = urlParams.get('divisao');
    const fichaSelecionada = JSON.parse(localStorage.getItem('fichaSelecionada'));
    const selectedDay = localStorage.getItem('selectedDay');

    const agrupamento = document.getElementById('nome-agrupamento');
    let divisaoCapitalizada = capitalizeFirstLetter(divisoes[divisao]);

    if (divisaoCapitalizada == "Bracos") {
        divisaoCapitalizada = "Braços";
    }
    if (divisaoCapitalizada == "Abdomen") {
        divisaoCapitalizada = "Abdômen";
    }

    agrupamento.innerText = `Exercícios de ${divisaoCapitalizada}`;

    fetch('/exercicios')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao obter exercícios');
            }
            return response.json();
        })
        .then(exercicios => {
            console.log(exercicios); // Exibe a lista de exercícios no console
            // Filtra os exercícios de acordo com a divisão
            const exerciciosFiltrados = filtrarExerciciosPorDivisao(exercicios, divisao);
            // Chama a função para criar o formulário de exercícios
            criarFormularioExercicios(exerciciosFiltrados);

            // Adiciona o evento de escuta para a barra de pesquisa
            const searchBar = document.getElementById('search-bar');
            searchBar.addEventListener('input', function() {
                const searchTerm = searchBar.value.trim().toLowerCase();
                const exerciciosFiltradosPorPesquisa = exerciciosFiltrados.filter(exercicio => 
                    exercicio.nome.toLowerCase().includes(searchTerm)
                );
                criarFormularioExercicios(exerciciosFiltradosPorPesquisa);
            });
        })
        .catch(error => {
            console.error('Erro:', error);
        });

        const formExercicios = document.getElementById('form-exercicios');
        formExercicios.addEventListener('submit', async function(event) {
            event.preventDefault(); // Impede o envio padrão do formulário
    
            const checkboxes = formExercicios.querySelectorAll('input[name="exercicios"]:checked');
            const promises = [];
    
            checkboxes.forEach(checkbox => {
                const id_exercicio = checkbox.value;
                const data = new URLSearchParams();
                data.append('id_ficha', fichaSelecionada.id);
                data.append('id_exercicio', id_exercicio);
                data.append('dia_semana', selectedDay);
    
                promises.push(fetch('/fichas/exercicios', {
                    method: 'POST',
                    body: data
                }));
            });
    
            try {
                await Promise.all(promises);
                alert('Exercícios adicionados com sucesso');
                window.location.href = '/pages/CadastroExercicio.html';
            } catch (error) {
                console.error('Erro ao adicionar exercícios:', error);
                alert('Erro ao adicionar exercícios');
            }
        });
});

function filtrarExerciciosPorDivisao(exercicios, divisao) {
    const categoria = divisoes[divisao];
    return exercicios.filter(exercicio => exercicio.regiao.toLowerCase() === categoria);
}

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
        span.innerHTML = exercicio.nome + " - " + `<span class="exerc-equipamento">${exercicio.equipamento}</span>`;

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