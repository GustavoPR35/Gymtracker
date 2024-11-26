function formatarEntrada(input) {
    input.value = input.value.replace(/[^0-9.,]/g, '');
    input.value = input.value.replace(/,/g, '.');
    input.value = input.value.replace(/\.{2,}/g, '.');

    const partes = input.value.split('.');
    if (partes.length > 2) {
        input.value = partes[0] + '.' + partes.slice(1).join('');
    }
}

async function cadastrarUsuario(event) {
    event.preventDefault();
    const updateForm = document.getElementById('form-cadastro');
    const formData = new FormData(updateForm);
    let altura = parseFloat(formData.get('altura'));
    let peso = parseFloat(formData.get('peso'));
    let dataNascimento = formData.get('dataNascimento');
    let valid = true;
    altura = altura.toFixed(2);
    peso = peso.toFixed(2);
    formData.set('altura', altura);
    formData.set('peso', peso);
    if (isNaN(altura) || altura < 0.5 || altura > 2.5) {
        setFieldError('altura-cadastro', true);
        valid = false;
    } else {
        setFieldError('altura-cadastro', false);
    }
    if (isNaN(peso) || peso < 40 || peso > 300) { 
        setFieldError('peso-cadastro', true);
        valid = false;
    } else {
        setFieldError('peso-cadastro', false);
    }
    if (!isValidDate(dataNascimento)) {
        setFieldError('data-nascimento-cadastro', true);
        valid = false;
    } else {
        setFieldError('data-nascimento-cadastro', false);
    }
    if (!valid) {
        return;
    }
    const userData = new URLSearchParams(formData);
    try {
        const response = await fetch('/usuario/cadastro', {
            method: 'POST',
            body: userData
        });
        
        if (response.ok) {
            window.location.href = '/pages/Login.html';
        } else {
            const result = await response.json();
            console.log(result);
        }
    } catch (error) {
        console.log(error);
    }    
}

function setFieldError(fieldName, hasError) {
    const field = document.getElementById(fieldName);
    if (field) {
        if (hasError) {
            field.classList.add('error');
        } else {
            field.classList.remove('error');
        }
    }
}

function isValidDate(dateStr) {
    const date = new Date(dateStr);
    const today = new Date();
    return !isNaN(date.getTime()) && date < today && date.getFullYear() > 1950;
}