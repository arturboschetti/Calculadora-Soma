import {somar} from "./calculadora.js";

const numeroUm = document.getElementById("i1");
const numeroDois = document.getElementById("i2");
const botaoSomar = document.getElementById("botao");
const resultado = document.getElementById("resultado");

botaoSomar.addEventListener("click", function()
{
    const valorUm = Number(numeroUm.value);
    const valorDois = Number(numeroDois.value);

    const resultadoSoma = somar(valorUm, valorDois);

    resultado.innerHTML = resultadoSoma;
})