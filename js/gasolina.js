function ejercicioGasolina() {
  const clave = prompt("Ingrese clave (A, B, C)").toUpperCase();
  const litros = parseFloat(prompt("Litros consumidos"));
  let precio = clave === "A" ? 7 : clave === "B" ? 7.5 : clave === "C" ? 5 : null;
  if (precio) {
    alert(`Total a pagar: Q${(precio * litros).toFixed(2)}`);
  } else {
    alert("Clave inválida");
  }
}