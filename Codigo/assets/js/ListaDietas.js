// Função para habilitar/desabilitar o botão com base nos radios selecionados
function toggleButtonState() {
    const radios = document.querySelectorAll('input[name="id-dieta"]');
    const viewButton = document.getElementById('btn-visualizar-dieta')
    
    // Verifica se algum radio está selecionado
    const isChecked = Array.from(radios).some(radio => radio.checked);
    
    // Habilita o botão se um radio for selecionado
    viewButton.disabled = !isChecked;
}

function init() {
    // Garantir que os botões estejam desabilitados quando carregar a página
    toggleButtonState();

    // Adiciona um event listener a todos os radios
    const radios = document.querySelectorAll('input[name="id-dieta"]');
    radios.forEach(radio => {
        radio.addEventListener('change', toggleButtonState);
    });
}

window.onload = init;