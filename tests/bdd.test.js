/**
 * MOTOR DE TESTES BDD (Gherkin Style)
 */
const GherkinTest = {
    dado: null,
    e: null,
    resultadoObtido: null,

    cenario: function(nome, passos) {
        console.group(`Cenário: ${nome}`);
        try {
            passos();
            console.log("%c✅ Passou", "color: green; font-weight: bold;");
        } catch (error) {
            console.error(`%c❌ Falhou: ${error.message}`, "color: red;");
        }
        console.groupEnd();
        // Reset para o próximo cenário
        this.dado = null;
        this.e = null;
        this.resultadoObtido = null;
    },

    DadoQueEuTenhoOValor: function(val) { this.dado = val; },
    EOValor: function(val) { this.e = val; },
    
    QuandoEuSomo: function() {
        this.resultadoObtido = CalculadoraEngine.somar(this.dado, this.e);
    },
    QuandoEuDivido: function() {
        this.resultadoObtido = CalculadoraEngine.dividir(this.dado, this.e);
    },

    EntaoOResultadoDeveSer: function(esperado) {
        if (this.resultadoObtido !== esperado) {
            throw new Error(`Esperado ${esperado}, mas obteve ${this.resultadoObtido}`);
        }
    }
};

function rodarTodosOsTestes() {
    console.log("%c--- INICIANDO SUÍTE COMPLETA DE TESTES ---", "font-weight: bold; color: blue;");

    // SOMA
    GherkinTest.cenario("Soma simples", () => {
        GherkinTest.DadoQueEuTenhoOValor(10);
        GherkinTest.EOValor(5);
        GherkinTest.QuandoEuSomo();
        GherkinTest.EntaoOResultadoDeveSer(15);
    });
}