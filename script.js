function procesarNumeros() {
  let sumaImpares = 0, sumaPares = 0, conteoPares = 0;
  while (true) {
    let entrada = prompt("Ingrese un número (0 para salir):");
    let num = parseInt(entrada);
    if (isNaN(num)) {
      alert("Ingrese un número válido.");
      continue;
    }
    if (num === 0) break;
    if (num % 2 === 0) {
      sumaPares += num;
      conteoPares++;
    } else {
      sumaImpares += num;
    }
  }
  let promedioPares = conteoPares > 0 ? (sumaPares / conteoPares) : 0;
  alert(`Suma de impares: ${sumaImpares}\nPromedio de pares: ${promedioPares.toFixed(2)}`);
}