function ejercicioVehiculos() {
  const marcas = ["Toyota", "Honda", "Ford", "Chevrolet", "BMW", "Audi", "Hyundai", "Kia", "Mazda", "Nissan"];

  console.log("🔁 Recorrido con for...in:");
  for (let i in marcas) {
    console.log(`Índice ${i}: ${marcas[i]}`);
  }

  console.log("🔁 Recorrido con for...of:");
  for (let marca of marcas) {
    console.log(`Marca: ${marca}`);
  }

  console.log("🔁 Recorrido con for tradicional:");
  for (let i = 0; i < marcas.length; i++) {
    console.log(`Posición ${i}: ${marcas[i]}`);
  }

  console.log("🔁 Recorrido descendente con for tradicional:");
  for (let i = marcas.length - 1; i >= 0; i--) {
    console.log(`Posición ${i}: ${marcas[i]}`);
  }

  alert("Revisa la consola (F12) para ver los recorridos de las marcas de vehículos.");
}S