function ejercicioNotas() {
  let notas = [];
  for (let i = 0; i < 15; i++) {
    const curso = prompt(`Nombre del curso #${i + 1}`);
    const nota = parseFloat(prompt(`Nota del curso ${curso}`));
    notas.push(nota);
  }

  const rango = {
    r1: notas.filter(n => n <= 40),
    r2: notas.filter(n => n > 40 && n <= 70),
    r3: notas.filter(n => n > 70 && n <= 100)
  };

  alert(`
    a. Notas entre 0-40: ${rango.r1.length}
    b. Notas entre 41-70: ${rango.r2.length}
    c. Notas entre 71-100: ${rango.r3.length}
    d. Suma 0-40: ${rango.r1.reduce((a,b)=>a+b,0)}
    e. Suma 41-70: ${rango.r2.reduce((a,b)=>a+b,0)}
    f. Suma 71-100: ${rango.r3.reduce((a,b)=>a+b,0)}
    g. Total notas: ${notas.length}
    h. Suma total: ${notas.reduce((a,b)=>a+b,0)}
    i. Promedio 71-100: ${(rango.r3.reduce((a,b)=>a+b,0)/rango.r3.length).toFixed(2)}
    j. Promedio total: ${(notas.reduce((a,b)=>a+b,0)/notas.length).toFixed(2)}
  `);
}