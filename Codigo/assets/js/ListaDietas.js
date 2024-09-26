// Função para habilitar/desabilitar o botão com base nos radios selecionados
function toggleButtonState() {
    const radios = document.querySelectorAll('input[name="id-dieta"]');
    const viewButton = document.getElementById('btn-visualizar-dieta')
    
    // Verifica se algum radio está selecionado
    const isChecked = Array.from(radios).some(radio => radio.checked);
    
    // Habilita o botão se um radio for selecionado
    viewButton.disabled = !isChecked;
}

//Colocar um array de dietas no localStorage
function criarLSdietas() {
    let dietas = [];  // Array principal que contém as dietas
    localStorage.setItem('dietas', JSON.stringify(dietas));
    listarDietas();
}

function criarDieta() {
    //Pegar o array de dietas
    let dietas = JSON.parse(localStorage.getItem('dietas')) || [];
    
    var codDieta;
    if (dietas.length > 0) {
        codDieta = parseInt(dietas[dietas.length-1].id) + 1;
    }
    else {
        codDieta = 0;
    }
    let nomeDieta = document.getElementById('tst-nome-dieta').value.trim();

    let dieta = {
        "id": codDieta,
        "nome": nomeDieta
    }

    dietas.push(dieta);

    localStorage.setItem('dietas', JSON.stringify(dietas));
    listarDietas();
}

function listarDietas() {
    //Pegar array de dietas do localStorage
    let dietas = JSON.parse(localStorage.getItem('dietas')) || [];

    let dietasContainer = document.getElementsByClassName('lista-dietas')[0];

    //Pegar botão
    let btnVisualizar = document.getElementById("btn-visualizar-dieta");

    //Se não houver nenhuma ficha cadastrada
    if (dietas.length == 0) {
        //Limpar a div antes
        dietasContainer.innerHTML = '';
        let p = document.createElement('p');
        p.innerHTML = "Você não possui nenhuma dieta.";
        dietasContainer.appendChild(p);

        btnVisualizar.disabled = true;
    }
    else {
        //Limpar a div antes de colocar as fichas
        dietasContainer.innerHTML = '';
    
        //Loop pra adicionar um label com tags input e span no container de acordo com a ficha atual no array
        dietas.forEach((dieta) => {
            let label = document.createElement('label');
            label.classList.add('dieta');
            label.setAttribute('for', dieta.id);
    
            let input = document.createElement('input');
            input.type = 'radio';
            input.id = dieta.id;
            input.name = 'id-dieta';
            input.value = dieta.id;
    
            let span = document.createElement('span');
            span.innerText = dieta.nome;
    
            //Append do input e do span no label
            label.appendChild(input);
            label.appendChild(span);
    
            //Append do label no container de fichas
            dietasContainer.appendChild(label);
        });

        // Ativar o botão quando houver dieta
        btnVisualizar.disabled = false;
    }

}

function init() {
    listarDietas();
    // Garantir que os botões estejam desabilitados quando carregar a página
    toggleButtonState();

    // Adiciona um event listener a todos os radios
    const radios = document.querySelectorAll('input[name="id-dieta"]');
    radios.forEach(radio => {
        radio.addEventListener('change', toggleButtonState);
    });
}

window.onload = init;