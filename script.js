/**
 * ENGINE DA CALCULADORA (Lógica de Negócio)
 * Este objeto contém as funções puras que os alunos devem implementar.
 */
const CalculadoraEngine = {
    somar: (a, b) => {
        // TODO: Implementar lógica de soma
        return null; 
    },
    subtrair: (a, b) => {
        // TODO: Implementar lógica de subtração
        return null;
    },
    multiplicar: (a, b) => {
        // TODO: Implementar lógica de multiplicação
        return null;
    },
    dividir: (a, b) => {
        // TODO: Implementar lógica de divisão e tratamento de erro (divisão por zero)
        return null;
    }
};

/**
 * CONTROLADOR DA INTERFACE (DOM)
 * Gerencia o que aparece na tela e chama a Engine.
 */
let operacaoAtual = '';
let operacaoAnterior = '';
let operador = undefined;

const telaAtual = document.getElementById('current-operation');
const telaAnterior = document.getElementById('previous-operation');

function inserirNumero(numero) {
    if (numero === '.' && operacaoAtual.includes('.')) return;
    operacaoAtual = operacaoAtual.toString() + numero.toString();
    atualizarDisplay();
}

function definirOperacao(op) {
    if (operacaoAtual === '') return;
    if (operacaoAnterior !== '') calcular();
    operador = op;
    operacaoAnterior = operacaoAtual;
    operacaoAtual = '';
    atualizarDisplay();
}

function calcular() {
    let resultado = 0;
    const a = parseFloat(operacaoAnterior);
    const b = parseFloat(operacaoAtual);

    if (isNaN(a) || isNaN(b)) return;

    // O Controller chama as funções separadas da Engine
    switch (operador) {
        case '+':
            resultado = CalculadoraEngine.somar(a, b);
            break;
        case '-':
            resultado = CalculadoraEngine.subtrair(a, b);
            break;
        case '*':
            resultado = CalculadoraEngine.multiplicar(a, b);
            break;
        case '/':
            resultado = CalculadoraEngine.dividir(a, b);
            break;
        default:
            return;
    }

    // Validação simples para o display caso a função retorne null ou erro
    operacaoAtual = resultado !== null ? resultado : "Erro";
    operador = undefined;
    operacaoAnterior = '';
    atualizarDisplay();
}

function limpar() {
    operacaoAtual = '';
    operacaoAnterior = '';
    operador = undefined;
    atualizarDisplay();
}

function deletar() {
    operacaoAtual = operacaoAtual.toString().slice(0, -1);
    atualizarDisplay();
}

function atualizarDisplay() {
    telaAtual.innerText = operacaoAtual || '0';
    telaAnterior.innerText = operador ? `${operacaoAnterior} ${operador}` : '';
}