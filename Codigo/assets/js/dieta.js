document.addEventListener('DOMContentLoaded', function () {
    function loadSavedData() {
        const savedCarbs = localStorage.getItem('carbs');
        const savedProteins = localStorage.getItem('proteins');
        const savedFats = localStorage.getItem('fats');

        if (savedCarbs) {
            document.getElementById('carbs-value').innerText = savedCarbs + ' g';
        }
        if (savedProteins) {
            document.getElementById('proteins-value').innerText = savedProteins + ' g';
        }
        if (savedFats) {
            document.getElementById('fats-value').innerText = savedFats + ' g';
        }
        updateTotalCalories();
    }

    function enableEdit(macroId) {
        document.getElementById(macroId + '-value').style.display = 'none';
        document.getElementById(macroId + '-input').style.display = 'block';
        document.getElementById(macroId + '-save').style.display = 'block';
        document.getElementById(macroId + '-input').value = ''; 
    }

    function saveEdit(macroId) {
        const newValue = document.getElementById(macroId + '-input').value;
        if (newValue !== '') {
            document.getElementById(macroId + '-value').innerText = newValue + ' g';
            localStorage.setItem(macroId, newValue); 
        }
        document.getElementById(macroId + '-value').style.display = 'block';
        document.getElementById(macroId + '-input').style.display = 'none';
        document.getElementById(macroId + '-save').style.display = 'none';

        updateTotalCalories();
    }

    function updateTotalCalories() {
        const carbs = parseFloat(localStorage.getItem('carbs')) || 0;
        const proteins = parseFloat(localStorage.getItem('proteins')) || 0;
        const fats = parseFloat(localStorage.getItem('fats')) || 0;

        const totalCalories = (carbs * 4) + (proteins * 4) + (fats * 9);

        document.querySelector('.total-calories span').innerText = totalCalories + ' kcal';
    }

    document.querySelectorAll('.edit-icon').forEach(function (icon) {
        icon.addEventListener('click', function () {
            const macroId = this.parentElement.parentElement.id;
            enableEdit(macroId);
        });
    });

    document.querySelectorAll('.save-button').forEach(function (button) {
        button.addEventListener('click', function () {
            const macroId = this.parentElement.id;
            saveEdit(macroId);
        });
    });

    loadSavedData();
});

document.addEventListener('DOMContentLoaded', function() {
    // Função para obter o parâmetro da URL
    function getParameterByName(name) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(name);
    }

    // Obter o ID da dieta da URL
    const dietaId = getParameterByName('id-dieta');
    
    // Recuperar a dieta do localStorage
    function getDietaById(id) {
        const dietas = JSON.parse(localStorage.getItem('dietas')) || [];
        return dietas.find(dieta => dieta.id == id);  // Encontrar dieta com o ID correspondente
    }

    // Função para atualizar o nome da dieta no título
    function updateDietaInfo() {
        const dieta = getDietaById(dietaId);
        
        if (dieta) {
            document.querySelector('h1').textContent = dieta.nome;  // Atualiza o título da dieta
        } else {
            document.querySelector('h1').textContent = "Dieta não encontrada";
        }
    }

    // Função para exibir o dia da semana atual
    function updateDayOfWeek() {
        const daysOfWeek = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
        const currentDate = new Date();
        const currentDayOfWeek = daysOfWeek[currentDate.getDay()];
        
        document.querySelector('.date-picker p').textContent = currentDayOfWeek;
    }

    // Executar as funções para atualizar a página
    updateDietaInfo();
    updateDayOfWeek();
});