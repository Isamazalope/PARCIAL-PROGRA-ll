function ejercicioMes() {
  const mes = parseInt(prompt("Ingrese el número de mes (1-12)"));
  const año = parseInt(prompt("Ingrese el año"));
  const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const diasMes = [31, (año % 4 === 0 && (año % 100 !== 0 || año % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  if (mes >= 1 && mes <= 12) {
    alert(`${meses[mes - 1]} tiene ${diasMes[mes - 1]} días`);
  } else {
    alert("Mes inválido");
  }
}