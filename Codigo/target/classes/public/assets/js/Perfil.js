async function atualizarDadosUsuario(event) {
    event.preventDefault(); // Evita o envio do formulário

    const updateForm = document.getElementById('form-cadastro');
    const formData = new FormData(updateForm);
    let altura = parseFloat(formData.get('altura'));
    let peso = parseFloat(formData.get('peso'));
    altura = altura.toFixed(2);
    peso = peso.toFixed(2);
    formData.set('altura', altura);
    formData.set('peso', peso);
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
            //window.location.href = '/pages/Home.html';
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
}

function logout(){
    localStorage.clear();
    alert("Logout efetuado com sucesso.");
    window.location.href = "Home.html";
}

window.onload = function() {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (!usuarioLogado) {
        window.location.href = "Login.html";
        return;
    }
    document.getElementById('nome-cadastro').value = usuarioLogado.nome;
    document.getElementById('altura-cadastro').value = usuarioLogado.altura;
    document.getElementById('peso-cadastro').value = usuarioLogado.peso;
    document.getElementById('data-nascimento-cadastro').value = usuarioLogado.dataNascimento;
}