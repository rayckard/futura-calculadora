/*const primeiroNumero = document.getElementById('numero1').value;
const segundoNumero = document.getElementById('numero2').value;

const valor1 = parseInt(primeiroNumero);
const valor2 = parseInt(segundoNumero);

function obterValor(){
    const soma = valor1 + valor2;
    alert(soma);
    console.log(soma);
}*/
function obterValor() {
    // 1. Obter os valores dos campos de input usando seus IDs
    const valor1String = document.getElementById('numero1').value;
    const valor2String = document.getElementById('numero2').value;

    // 2. Converter as strings obtidas para números (Float para permitir decimais)
    // Se o campo estiver vazio ou não for um número válido, o parseFloat retorna NaN
    const valor1 = parseFloat(valor1String);
    const valor2 = parseFloat(valor2String);

    // 3. Obter o elemento onde o resultado será exibido
    const elementoResultado = document.getElementById('resultado');

    // 4. Verificar se a conversão foi bem-sucedida (se os valores são válidos)
    if (isNaN(valor1) || isNaN(valor2)) {
        elementoResultado.textContent = "Por favor, insira dois números válidos.";
        elementoResultado.style.backgroundColor = "#f2dede"; // Cor de erro
        elementoResultado.style.color = "#a94442"; // Texto de erro
        return; // Interrompe a função
    }

    // 5. Realizar a soma
    const soma = valor1 + valor2;

    // 6. Exibir o resultado na tela
    elementoResultado.textContent = `A soma é: ${soma}`;
    elementoResultado.style.backgroundColor = "#dff0d8"; // Cor de sucesso
    elementoResultado.style.color = "#3c763d"; // Texto de sucesso
    console.log(soma);
    alert(soma);
}
