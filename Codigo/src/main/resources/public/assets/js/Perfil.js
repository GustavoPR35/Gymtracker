<<<<<<< HEAD
=======
<<<<<<< Updated upstream
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
async function atualizarDadosUsuario(event) {
    event.preventDefault(); // Evita o envio do formulário

    const updateForm = document.getElementById('form-cadastro');
    const formData = new FormData(updateForm);

    // Pega o ID do usuário armazenado no localStorage
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (usuarioLogado && usuarioLogado.id) {
        formData.append('id', usuarioLogado.id); // Adiciona o ID ao FormData
    }

    const userData = new URLSearchParams(formData);

    try {
        const response = await fetch('/usuario/update', {
            method: 'POST',
            body: userData
        });
        
        if (response.ok) {
            const usuario = await response.json();
            armazenarUsuarioLogado(usuario);
            window.location.href = '/pages/Home.html';
        } else {
            const result = await response.json();
            document.getElementById('mensagem-aviso').innerText = result.mensagem;
        }
    } catch (error) {
        document.getElementById('mensagem-aviso').innerText = 'Erro ao atualizar usuário: ' + error.message;
    }
}

function armazenarUsuarioLogado(usuario) {
    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
<<<<<<< HEAD
=======
<<<<<<<< HEAD:Codigo/src/main/resources/public/assets/js/Perfil.js
========
=======
async function atualizarDadosUsuario(event) {
    event.preventDefault(); // Evita o envio do formulário

    const updateForm = document.getElementById('form-cadastro');
    const formData = new FormData(updateForm);

    // Pega o ID do usuário armazenado no localStorage
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (usuarioLogado && usuarioLogado.id) {
        formData.append('id', usuarioLogado.id); // Adiciona o ID ao FormData
    }

    const userData = new URLSearchParams(formData);

    try {
        const response = await fetch('/usuario/update', {
            method: 'POST',
            body: userData
        });
        
        if (response.ok) {
            const usuario = await response.json();
            armazenarUsuarioLogado(usuario);
            window.location.href = '/pages/Home.html';
        } else {
            const result = await response.json();
            document.getElementById('mensagem-aviso').innerText = result.mensagem;
        }
    } catch (error) {
        document.getElementById('mensagem-aviso').innerText = 'Erro ao atualizar usuário: ' + error.message;
    }
}

function armazenarUsuarioLogado(usuario) {
    localStorage.setItem('usuarioLogado', JSON.stringify(usuario));
>>>>>>>> f671fb27031a089c8693405ccba3e92ad870b6ad:Codigo/target/classes/public/assets/js/Perfil.js
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
}

window.onload = function() {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (usuarioLogado) {
        document.getElementById('nome-cadastro').value = usuarioLogado.nome;
        document.getElementById('altura-cadastro').value = usuarioLogado.altura;
        document.getElementById('peso-cadastro').value = usuarioLogado.peso;
        document.getElementById('data-nascimento-cadastro').value = usuarioLogado.dataNascimento;
    }
<<<<<<< HEAD
=======
<<<<<<<< HEAD:Codigo/src/main/resources/public/assets/js/Perfil.js
========
>>>>>>> Stashed changes
>>>>>>>> f671fb27031a089c8693405ccba3e92ad870b6ad:Codigo/target/classes/public/assets/js/Perfil.js
>>>>>>> 5971cb37a0db6acc663e2d556f469a586b324df4
}