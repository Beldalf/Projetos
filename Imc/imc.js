const calcular = document.getElementById("calcular");
const resultado = document.getElementById("resultado");

function imc() {
  const nome = document.getElementById("nome").value;
  const altura = document.getElementById("altura").value;
  const peso = document.getElementById("peso").value;

  if (nome !== "" && altura !== "" && peso !== "") {
    const valorIMC = (peso / (altura * altura)).toFixed(1);

    let classificacao = "";
    if (valorIMC < 18.5) {
      classificacao = "Abaixo do peso.";
    } else if (valorIMC < 25) {
      classificacao = "Peso ideial. Parabens!!!";
    } else if (valorIMC < 30) {
      classificacao = "Sobrepeso";
    } else if (valorIMC < 35) {
      classificacao = "Obsidade 1";
    } else if (valorIMC < 40) {
      classificacao = " Obsidade 2";
    } else {
      classificacao = " Obsidade Morbida";
    }
    resultado.textContent = `${nome} seu IMC é ${valorIMC} e você está ${classificacao}`;
  } else {
    resultado.textContent = "Preencha todos os campos";
  }
}

calcular.addEventListener("click", imc);
