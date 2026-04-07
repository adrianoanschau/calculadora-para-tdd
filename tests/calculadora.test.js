/**
 * TEST RUNNER MINIMALISTA
 * @param {string} desc - Descrição do que o teste está validando
 * @param {function} fn - Função que contém a lógica do teste
 */
function test(desc, fn) {
    try {
        fn();
        console.log(`✅ PASSOU: ${desc}`);
    } catch (error) {
        console.error(`❌ FALHOU: ${desc}`);
        console.error(error);
    }
}

/**
 * FUNÇÃO DE ASSERÇÃO
 * Verifica se o valor obtido é igual ao esperado
 */
function assertEquals(obtido, esperado) {
    if (obtido !== esperado) {
        throw new Error(`Esperava "${esperado}", mas retornou "${obtido}"`);
    }
}

// Função para rodar a suíte de testes no console
function rodarTestes() {
    console.group("Suíte de Testes: CalculadoraEngine");

    test("Deve somar 2 + 3 e retornar 5", () => {
        const resultado = CalculadoraEngine.somar(2, 3);
        assertEquals(resultado, 5);
    });

    test("Deve subtrair 10 de 5 e retornar -5", () => {
        const resultado = CalculadoraEngine.subtrair(5, 10);
        assertEquals(resultado, -5);
    });

    test("Deve multiplicar 4 por 5 e retornar 20", () => {
        const resultado = CalculadoraEngine.multiplicar(4, 5);
        assertEquals(resultado, 20);
    });

    test("Deve dividir 20 por 2 e retornar 10", () => {
        const resultado = CalculadoraEngine.dividir(20, 2);
        assertEquals(resultado, 10);
    });

    test("Deve tratar divisão por zero adequadamente", () => {
        const resultado = CalculadoraEngine.dividir(10, 0);
        assertEquals(resultado, "Erro: Divisão por zero");
    });

    console.groupEnd();
}

// Para rodar automaticamente ao carregar a página (opcional)
// window.onload = rodarTestes;