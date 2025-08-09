function ejercicioVotacion() {
  let stats = {
    HUEHUETENANGO: [], QUETZALTENANGO: [], GUATEMALA: []
  };
  while (true) {
    const depto = prompt("Ingrese departamento (HUEHUETENANGO, QUETZALTENANGO, GUATEMALA o SALIR)").toUpperCase();
    if (depto === "SALIR") break;
    if (!stats[depto]) {
      alert("Departamento inválido");
      continue;
    }
    const edad = parseInt(prompt("Ingrese edad"));
    stats[depto].push(edad);
    alert(edad >= 18 ? "Puede votar" : "No puede votar");
  }

  function resumen(depto) {
    const mayores = stats[depto].filter(e => e >= 18).length;
    const menores = stats[depto].length - mayores;
    const promedio = (stats[depto].reduce((a, b) => a + b, 0) / stats[depto].length || 0).toFixed(2);
    return `
      ${depto}: Total = ${stats[depto].length}, Mayores = ${mayores}, Menores = ${menores}, Promedio edad = ${promedio}
    `;
  }

  alert([
    resumen("HUEHUETENANGO"),
    resumen("QUETZALTENANGO"),
    resumen("GUATEMALA")
  ].join("\n"));
}