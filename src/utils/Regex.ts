export const validarCpf = (cpf: string): boolean => {
    const cpfLimpo = cpf.replace(/[^\d]/g, '');

    if (cpfLimpo.length !== 11) {
        return false;
    }

    const cpfRepetido = /^(\d)\1{10}$/.test(cpfLimpo);
    if (cpfRepetido) {
        return false;
    }

    let soma = 0;
    let resto;

    for (let i = 0; i < 9; i++) {
        soma += parseInt(cpfLimpo.charAt(i)) * (10 - i);
    }

    resto = (soma * 10) % 11;

    if ((resto === 10) || (resto === 11)) {
        resto = 0;
    }

    if (resto !== parseInt(cpfLimpo.charAt(9))) {
        return false;
    }

    soma = 0;
    
    for (let i = 0; i < 10; i++) {
        soma += parseInt(cpfLimpo.charAt(i)) * (11 - i);
    }
    
    resto = (soma * 10) % 11;

    if ((resto === 10) || (resto === 11)) {
        resto = 0;
    }

    if (resto !== parseInt(cpfLimpo.charAt(10))) {
        return false;
    }

    return true;
}

export const validarEmail = (email: string): boolean => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!email) {
        return false;
    }

    return emailRegex.test(email);
}

export const validarTelefone = (telefone: string): boolean => {
    const telefoneLimpo = telefone.replace(/[^\d]/g, '');

    
    
    const telefoneRegex = /^(\d{2})(\d{8,9})$/;

    if (telefoneLimpo.length < 10 || telefoneLimpo.length > 11) {
        return false;
    }

    if (telefoneLimpo.length === 11) {
        if (telefoneLimpo[2] !== '9') {
            return false;
        }
    }
    
    return telefoneRegex.test(telefoneLimpo);
}