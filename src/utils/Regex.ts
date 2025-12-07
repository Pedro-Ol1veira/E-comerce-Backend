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