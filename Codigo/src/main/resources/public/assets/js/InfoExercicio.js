document.addEventListener('DOMContentLoaded', function() {
    // Obter o ID do exercício da URL
    const urlParams = new URLSearchParams(window.location.search);
    const exercicioId = urlParams.get('id');

    if (exercicioId) {
        // Fazer uma requisição para obter os detalhes do exercício
        fetch(`/exercicios/${exercicioId}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Erro ao obter detalhes do exercício');
                }
                return response.json(); // Converte a resposta JSON em um objeto JavaScript
            })
            .then(exercicio => {
                preencherDetalhesExercicio(exercicio); // Chama a função para preencher os detalhes do exercício
            })
            .catch(error => {
                console.error('Erro:', error);
            });
    } else {
        console.error('ID do exercício não encontrado na URL');
    }
});

function preencherDetalhesExercicio(exercicio) {
    // Preencher o nome do exercício
    const nomeExercicio = document.querySelector('.container-info h2');
    nomeExercicio.textContent = exercicio.nome;

    // Preencher a descrição com a execução do exercício
    const descricaoExercicio = document.querySelector('.descricao p');
    descricaoExercicio.textContent = exercicio.execucao;
}