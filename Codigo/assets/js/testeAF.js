function criarListaDeFichas() {
    let fichas = [];
    localStorage.setItem('testes', JSON.stringify(fichas));
}

function criarFicha() {
    let fichas = JSON.parse(localStorage.getItem('testes')) || [];

    var codFicha;
    if (fichas.length > 0) {
        codFicha = parseInt(fichas[fichas.length-1].id) + 1;
    }
    else {
        codFicha = 0;
    }
    let nomeFicha = document.getElementsByName("nomeFicha")[0].value;

    let ficha = {
        "id": codFicha,
        "nome": nomeFicha
    }

    fichas.push(ficha);
    for(let i = 0; i < fichas.length; i++) {
        console.log(fichas[i]);
    }
    localStorage.setItem('testes', JSON.stringify(fichas));
}

function listarFichas() {
    //Pegar o array de fichas do localStorage
    let fichas = JSON.parse(localStorage.getItem('testes')) || [];

    //Pegar o div que vai ter as fichas
    let fichaContainer = document.getElementById('teste-lista-fichas');

    //Limpar a div antes de colocar as fichas
    fichaContainer.innerHTML = '';

    //Loop pra adicionar um label com tags input e span no container de acordo com a ficha atual no array
    fichas.forEach((ficha) => {
        let label = document.createElement('label');
        label.classList.add('ficha');
        label.setAttribute('for', ficha.id);

        let input = document.createElement('input');
        input.type = 'radio';
        input.id = ficha.id;
        input.name = 'id-ficha';
        input.value = ficha.id;

        let span = document.createElement('span');
        span.innerText = ficha.nome;

        //Append do input e do span no label
        label.appendChild(input);
        label.appendChild(span);

        //Append do label no container de fichas
        fichaContainer.appendChild(label);
    });
}

function init() {
    listarFichas();
}

window.onload = init;