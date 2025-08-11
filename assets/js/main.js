class ValidaCPF {
    constructor(cpfEnviado) {
        Object.defineProperty(this, 'cpfLimpo', { // Retornando o CPF limpo mantendo-o uma string.
            value: cpfEnviado.replace(/\D+/g, '')
        });
    }

    eSequencia() { // Se o primeiro dígito do CPF se repetir por todo o cpf se configura uma sequencia.
        return this.cpfLimpo.charAt(0).repeat(this.cpfLimpo.length) === this.cpfLimpo;
    }

    geraNovoCPF() { // Gerando um "Novo CPF" após passar pelos calculos de validação.
        const cpfSemDigitos = this.cpfLimpo.slice(0, -2); // Retirando os dois ultimos digitos do cpf.
        const digito1 = ValidaCPF.geraDigito(cpfSemDigitos) // Resultado do primeiro calculo -> Primeiro digito.
        const digito2 = ValidaCPF.geraDigito(cpfSemDigitos + digito1) // Resultado do segundo calculo -> Segundo digito.
        this.novoCPF = cpfSemDigitos + digito1 + digito2; // Concatenando o CPF com os valores dos calculos (digitos).
    }

    static geraDigito(cpfSemDigitos) {
        let total = 0;
        let reverso = cpfSemDigitos.length + 1;
        
        for(let stringNumerica of cpfSemDigitos) {
            total += reverso * Number(stringNumerica);
            reverso --;
        }

        const digito = 11 - (total % 11);
        return digito <= 9 ? String(digito) : '0'; // Se o dígito for menor ou igual a 9 retorna o digito, se não retorna 0 (mantendo-o string)
    }

    valida() {
        if(!this.cpfLimpo) return false;
        if(typeof this.cpfLimpo !== 'string') return false;
        if(this.cpfLimpo.length !== 11) return false;
        if(this.eSequencia()) return false;
        this.geraNovoCPF();

        return this.novoCPF === this.cpfLimpo; // Se o CPF checado for igual ao CPF recebido retorna true
    }
}

function validarCPF() {
    const cpf = document.getElementById('cpf').value;
    const resultado = document.getElementById('resultado');

    const cpfValidado = new ValidaCPF(cpf);

    resultado.className = 'resultado';

    if (cpfValidado.valida()) {
        resultado.textContent = 'CPF válido!';
        resultado.classList.add('valido');
    } else {
        resultado.textContent = 'CPF inválido!';
        resultado.classList.add('invalido');
    }
}

document.getElementById('botao-validar').addEventListener('click', validarCPF);

document.getElementById('cpf').addEventListener('keyup', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // Impede envio de formulário (caso tenha)
        validarCPF();
    }
});