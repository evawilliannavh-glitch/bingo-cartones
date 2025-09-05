const cartones = {};

function generarNumeros(min, max) {
  const nums = [];
  while (nums.length < 5) {
    const num = Math.floor(Math.random() * (max - min + 1)) + min;
    if (!nums.includes(num)) nums.push(num);
  }
  return nums;
}

function generarCarton() {
  const columnas = {
    B: generarNumeros(1, 15),
    I: generarNumeros(16, 30),
    N: generarNumeros(31, 45),
    G: generarNumeros(46, 60),
    O: generarNumeros(61, 75)
  };

  const carton = [];
  for (let i = 0; i < 5; i++) {
    carton.push([
      columnas.B[i],
      columnas.I[i],
      i === 2 ? '⭐' : columnas.N[i],
      columnas.G[i],
      columnas.O[i]
    ]);
  }

  return carton;
}

// Generar 200 cartones con IDs
for (let i = 1; i <= 200; i++) {
  const id = `carton${i.toString().padStart(3, '0')}`;
  cartones[id] = generarCarton();
}

function buscarCarton() {
  let id = document.getElementById('buscador').value.trim();

  // 👉 Convertir número como "01" en "carton001"
  if (!id.startsWith('carton')) {
    id = `carton${id.padStart(3, '0')}`;
  }

  const carton = cartones[id];
  const resultado = document.getElementById('resultado');
  resultado.innerHTML = '';

  if (!carton) {
    resultado.innerHTML = 'Cartón no encontrado';
    return;
  }

  const div = document.createElement('div');
  div.className = 'carton';

  // 👉 Añadir fila de letras BINGO
  const letras = ['B', 'I', 'N', 'G', 'O'];
  letras.forEach(letra => {
    const celdaDiv = document.createElement('div');
    celdaDiv.className = 'celda';
    celdaDiv.textContent = letra;
    div.appendChild(celdaDiv);
  });

  // 👉 Añadir los números del cartón
  carton.forEach(fila => {
    fila.forEach(celda => {
      const celdaDiv = document.createElement('div');
      celdaDiv.className = 'celda';
      if (celda === '⭐') celdaDiv.classList.add('estrella');
      celdaDiv.textContent = celda;
      div.appendChild(celdaDiv);
    });
  });

  resultado.appendChild(div);
}
function descargarCarton() {
  const resultado = document.getElementById('resultado');
  html2canvas(resultado).then(canvas => {
    const link = document.createElement('a');
    link.download = 'mi_carton_bingo.png';
    link.href = canvas.toDataURL();
    link.click();
  });
}