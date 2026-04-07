# 📑 Especificação de Testes - Calculadora Acadêmica

**Projeto:** Calculadora para Ensino de Ciclo de Vida de Testes  
**Metodologia:** BDD (Behavior Driven Development)  
**Linguagem:** Gherkin / Português

---

## ➕ Funcionalidade: Soma
Como um usuário, quero somar dois valores para obter um total.

### Cenário: Soma de dois números inteiros positivos
- **Dado** que eu tenho o valor `10`
- **E** o valor `5`
- **Quando** eu somo os valores
- **Então** o resultado deve ser `15`

### Cenário: Soma com número negativo
- **Dado** que eu tenho o valor `10`
- **E** o valor `-2`
- **Quando** eu somo os valores
- **Então** o resultado deve ser `8`

### Cenário: Soma de números decimais
- **Dado** que eu tenho o valor `0.1`
- **E** o valor `0.2`
- **Quando** eu somo os valores
- **Então** o resultado deve ser `0.3`

---

## ➖ Funcionalidade: Subtração
Como um usuário, quero subtrair um valor de outro para saber a diferença.

### Cenário: Subtração resultando em valor positivo
- **Dado** que eu tenho o valor `50`
- **E** o valor `20`
- **Quando** eu subtraio os valores
- **Então** o resultado deve ser `30`

### Cenário: Subtração resultando em valor negativo
- **Dado** que eu tenho o valor `10`
- **E** o valor `15`
- **Quando** eu subtraio os valores
- **Então** o resultado deve ser `-5`

---

## ✖️ Funcionalidade: Multiplicação
Como um usuário, quero multiplicar valores para cálculos de escala.

### Cenário: Multiplicação por zero
- **Dado** que eu tenho o valor `7`
- **E** o valor `0`
- **Quando** eu multiplico os valores
- **Então** o resultado deve ser `0`

### Cenário: Multiplicação de dois números negativos
- **Dado** que eu tenho o valor `-4`
- **E** o valor `-3`
- **Quando** eu multiplico os valores
- **Então** o resultado deve ser `12`

---

## ➗ Funcionalidade: Divisão
Como um usuário, quero dividir valores para partilhar quantidades.

### Cenário: Divisão exata
- **Dado** que eu tenho o valor `10`
- **E** o valor `2`
- **Quando** eu divido os valores
- **Então** o resultado deve ser `5`

### Cenário: Divisão por zero (Regra de Exceção)
- **Dado** que eu tenho o valor `8`
- **E** o valor `0`
- **Quando** eu divido os valores
- **Então** o resultado deve ser `"Erro: Divisão por zero"`

---

## 📊 Matriz de Rastreabilidade de Testes

| ID | Operação | Entrada A | Entrada B | Resultado Esperado | Objetivo do Teste |
|:---|:---|:---|:---|:---|:---|
| **CT01** | Soma | 10 | 5 | 15 | Validar soma simples |
| **CT02** | Soma | 10 | -2 | 8 | Validar lógica com negativos |
| **CT03** | Soma | 0.1 | 0.2 | 0.3 | Validar precisão decimal |
| **CT04** | Subtração | 50 | 20 | 30 | Validar diferença positiva |
| **CT05** | Subtração | 10 | 15 | -5 | Validar diferença negativa |
| **CT06** | Multiplicação| 7 | 0 | 0 | Validar nulo na multiplicação |
| **CT07** | Multiplicação| -4 | -3 | 12 | Validar regra de sinais |
| **CT08** | Divisão | 10 | 2 | 5 | Validar quociente inteiro |
| **CT09** | Divisão | 8 | 0 | "Erro: Divisão por zero" | Validar tratamento de erro |
