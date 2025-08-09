function ejercicioIMC() {
  const peso = parseFloat(prompt("Ingrese su peso en kg"));
  const altura = parseFloat(prompt("Ingrese su altura en metros"));
  const imc = peso / (altura * altura);
  let estado = "";

  if (imc < 16) estado = "Criterio de ingreso hospitalario";
  else if (imc < 17) estado = "Infrapeso";
  else if (imc < 18) estado = "Bajo peso";
  else if (imc < 25) estado = "Peso normal (saludable)";
  else if (imc < 30) estado = "Sobrepeso (obesidad grado I)";
  else if (imc < 35) estado = "Sobrepeso crónico (obesidad grado II)";
  else if (imc < 40) estado = "Obesidad premórbida (grado III)";
  else estado = "Obesidad mórbida (grado IV)";

  alert(`Tu IMC es ${imc.toFixed(2)}. Estado: ${estado}`);
}