async function atualizarDadosUsuario(event) {
    event.preventDefault(); // Evita o envio do formulário
    const updateForm = document.getElementById('form-cadastro');
    const fotoPerfil = document.getElementById('foto_de_perfil');
    const formData = new FormData(updateForm);
    let altura = parseFloat(formData.get('altura'));
    let peso = parseFloat(formData.get('peso'));
    altura = altura.toFixed(2);
    peso = peso.toFixed(2);
    formData.set('altura', altura);
    formData.set('peso', peso);
    formData.set('foto_perfil', fotoPerfil.src);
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
            window.location.href = '/pages/Perfil.html';
        } else {
            const result = await response.json();
            document.getElementById('mensagem-aviso').innerText = result.mensagem;
        }
    } catch (error) {
        document.getElementById('mensagem-aviso').innerText = 'Erro ao atualizar usuário: ' + error.message;
    }
}

async function enviarImgParaAPI(imagem) {
    const formData = new FormData();
    formData.append('image', imagem);
    const response = await fetch('https://api.imgbb.com/1/upload?key=d40dec01f29b3e891bdcb3fc528e2c6e', {
        method: 'POST',
        body: formData
    });
    const data = await response.json();
    return data.data.url;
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
    document.getElementById('foto_de_perfil').src = usuarioLogado.foto_perfil;
    document.getElementById('btn-profissional').addEventListener('click', function(){
        window.location.href = "/pages/Profissional.html";
    })
    document.getElementById('enviar_foto').addEventListener('change', function(event){
        var file = event.target.files[0];
        enviarImgParaAPI(file).then(imageLink => {
            document.getElementById('foto_de_perfil').src = imageLink;
            return atualizarDadosUsuario(event);
        })
    })
}