// =========================================================
// NAVEGACIÓN, VALIDACIÓN Y UTILIDADES
// =========================================================
function mostrarSeccion(idSeccion, boton) {
  const secciones = document.querySelectorAll('.module-section');
  for (let i = 0; i < secciones.length; i++) {
    secciones[i].classList.remove('active');
  }
  const botones = document.querySelectorAll('.nav-btn');
  for (let i = 0; i < botones.length; i++) {
    botones[i].classList.remove('active');
  }
  document.getElementById(idSeccion).classList.add('active');
  boton.classList.add('active');
}

function cargarDatos(codigo, valores) {
  if (codigo === 'E4' || codigo === 'C5') {
    document.getElementById('in-' + codigo + '-a').value = valores[0];
    document.getElementById('in-' + codigo + '-b').value = valores[1];
  } else {
    document.getElementById('in-' + codigo).value = valores[0];
  }
  const out = document.getElementById('out-' + codigo);
  out.classList.remove('invalid');
  out.textContent = 'Listo para ejecutar...';
}

function mostrarSalida(idSalida, texto, esError) {
  const caja = document.getElementById(idSalida);
  if (esError) {
    caja.classList.add('invalid');
  } else {
    caja.classList.remove('invalid');
  }
  caja.textContent = texto;
}

// Valida y convierte una cadena a entero estricto (retorna null si no es válida)
function validarYConvertirEntero(cadena) {
  let i = 0;
  while (i < cadena.length && cadena[i] === ' ') i++;
  let fin = cadena.length - 1;
  while (fin >= i && cadena[fin] === ' ') fin--;

  if (i > fin) return null; // Vacío

  let signo = 1;
  if (cadena[i] === '-') {
    signo = -1;
    i++;
  } else if (cadena[i] === '+') {
    i++;
  }

  if (i > fin) return null; // Solo había un signo

  let numero = 0;
  for (let k = i; k <= fin; k++) {
    let code = cadena.charCodeAt(k);
    if (code < 48 || code > 57) {
      return null; // Carácter no numérico
    }
    numero = numero * 10 + (code - 48);
  }
  return numero * signo;
}

// Convierte cadena separada por comas usando .split(',') permitido en L1-L5
function validarYConvertirLista(cadena) {
  const partes = cadena.split(',');
  const lista = [];
  for (let i = 0; i < partes.length; i++) {
    const valor = validarYConvertirEntero(partes[i]);
    if (valor === null) {
      return null;
    }
    lista.push(valor);
  }
  if (lista.length === 0) return null;
  return lista;
}

function textoNoVacio(cadena) {
  for (let i = 0; i < cadena.length; i++) {
    if (cadena[i] !== ' ') return true;
  }
  return false;
}

// =========================================================
// MÓDULO 1: ENTEROS (E1 - E5) — SOLO ARITMÉTICA Y CICLOS
// =========================================================

// E1: Tabla de multiplicar de n (1 a 10)
function tablaMultiplicar(n) {
  let salida = '';
  for (let i = 1; i <= 10; i++) {
    salida = salida + n + ' x ' + i + ' = ' + (n * i);
    if (i < 10) {
      salida = salida + ' | ';
    }
  }
  return salida;
}

// E2: Contar cuántos dígitos pares tiene un entero positivo (solo aritmética)
function contarDigitosPares(n) {
  if (n === 0) return 1;
  let contador = 0;
  while (n > 0) {
    let digito = n % 10;
    if (digito % 2 === 0) {
      contador++;
    }
    n = (n - digito) / 10;
  }
  return contador;
}

// E3: Indicar si la suma de sus divisores propios es igual al número
function esNumeroPerfecto(n) {
  if (n <= 1) return 'No es perfecto';
  let sumaDivisores = 0;
  for (let i = 1; i < n; i++) {
    if (n % i === 0) {
      sumaDivisores = sumaDivisores + i;
    }
  }
  if (sumaDivisores === n) {
    return 'Es perfecto';
  } else {
    return 'No es perfecto';
  }
}

// E4: Calcular base^exponente con un ciclo (sin ** ni Math.pow)
function calcularPotencia(base, exponente) {
  let resultado = 1;
  for (let i = 0; i < exponente; i++) {
    resultado = resultado * base;
  }
  return resultado;
}

// E5: Convertir un entero a binario con divisiones sucesivas entre 2
function convertirABinario(n) {
  if (n === 0) return '0';
  let binario = '';
  while (n > 0) {
    let residuo = n % 2;
    binario = residuo + binario;
    n = (n - residuo) / 2;
  }
  return binario;
}

// =========================================================
// MÓDULO 2: CADENAS (C1 - C5)
// =========================================================

function esVocal(caracter) {
  const c = caracter.toLowerCase();
  return c === 'a' || c === 'e' || c === 'i' || c === 'o' || c === 'u' ||
         c === 'á' || c === 'é' || c === 'í' || c === 'ó' || c === 'ú';
}

// C1: Contar cuántas palabras empiezan con vocal
function contarPalabrasConVocal(texto) {
  let contador = 0;
  let enPalabra = false;
  for (let i = 0; i < texto.length; i++) {
    let c = texto[i];
    if (c !== ' ') {
      if (!enPalabra) {
        enPalabra = true;
        if (esVocal(c)) {
          contador++;
        }
      }
    } else {
      enPalabra = false;
    }
  }
  return contador;
}

// C2: Reemplazar cada letra por la siguiente del alfabeto (z -> a, Z -> A)
function cifrarSiguienteLetra(texto) {
  let resultado = '';
  for (let i = 0; i < texto.length; i++) {
    let codigo = texto.charCodeAt(i);
    if (codigo >= 97 && codigo <= 122) {
      resultado = resultado + (codigo === 122 ? 'a' : String.fromCharCode(codigo + 1));
    } else if (codigo >= 65 && codigo <= 90) {
      resultado = resultado + (codigo === 90 ? 'A' : String.fromCharCode(codigo + 1));
    } else {
      resultado = resultado + texto[i];
    }
  }
  return resultado;
}

// C3: Mostrar el texto sin vocales
function eliminarVocales(texto) {
  let resultado = '';
  for (let i = 0; i < texto.length; i++) {
    if (!esVocal(texto[i])) {
      resultado = resultado + texto[i];
    }
  }
  return resultado;
}

// C4: Mostrar la palabra más corta de una frase (si empatan, la primera)
function palabraMasCorta(frase) {
  let masCorta = '';
  let palabraActual = '';
  let primeraEncontrada = false;

  for (let i = 0; i <= frase.length; i++) {
    if (i < frase.length && frase[i] !== ' ') {
      palabraActual = palabraActual + frase[i];
    } else {
      if (palabraActual.length > 0) {
        if (!primeraEncontrada || palabraActual.length < masCorta.length) {
          masCorta = palabraActual;
          primeraEncontrada = true;
        }
        palabraActual = '';
      }
    }
  }
  return masCorta;
}

// C5: Indicar si dos palabras tienen exactamente las mismas letras
function sonAnagramas(palabra1, palabra2) {
  const a = palabra1.toLowerCase();
  const b = palabra2.toLowerCase();

  if (a.length !== b.length) {
    return 'No son anagramas';
  }

  for (let i = 0; i < a.length; i++) {
    let letra = a[i];
    let cont1 = 0;
    let cont2 = 0;
    for (let j = 0; j < a.length; j++) {
      if (a[j] === letra) cont1++;
      if (b[j] === letra) cont2++;
    }
    if (cont1 !== cont2) {
      return 'No son anagramas';
    }
  }
  return 'Sí son anagramas';
}

// =========================================================
// MÓDULO 3: LISTAS / ARREGLOS (L1 - L5)
// =========================================================

// L1: Suma de pares e impares por separado
function sumarParesEImpares(lista) {
  let sumaPares = 0;
  let sumaImpares = 0;
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] % 2 === 0) {
      sumaPares = sumaPares + lista[i];
    } else {
      sumaImpares = sumaImpares + lista[i];
    }
  }
  return 'Pares ' + sumaPares + ', Impares ' + sumaImpares;
}

// L2: Diferencia entre el mayor y el menor (sin Math.max/min)
function calcularRango(lista) {
  let mayor = lista[0];
  let menor = lista[0];
  for (let i = 1; i < lista.length; i++) {
    if (lista[i] > mayor) mayor = lista[i];
    if (lista[i] < menor) menor = lista[i];
  }
  return mayor - menor;
}

// L3: Nueva lista con el cuadrado de cada elemento
function obtenerCuadrados(lista) {
  const cuadrados = [];
  for (let i = 0; i < lista.length; i++) {
    cuadrados.push(lista[i] * lista[i]);
  }
  let texto = '[';
  for (let i = 0; i < cuadrados.length; i++) {
    texto = texto + cuadrados[i];
    if (i < cuadrados.length - 1) texto = texto + ',';
  }
  return texto + ']';
}

// L4: Indicar si la lista está en orden de menor a mayor
function estaOrdenada(lista) {
  for (let i = 0; i < lista.length - 1; i++) {
    if (lista[i] > lista[i + 1]) {
      return 'No está ordenada';
    }
  }
  return 'Sí está ordenada';
}

// L5: Cuántos valores distintos aparecen más de una vez
function contarValoresRepetidos(lista) {
  let repetidosDistintos = 0;
  for (let i = 0; i < lista.length; i++) {
    let yaVisto = false;
    for (let k = 0; k < i; k++) {
      if (lista[k] === lista[i]) {
        yaVisto = true;
        break;
      }
    }
    if (!yaVisto) {
      let apariciones = 0;
      for (let j = 0; j < lista.length; j++) {
        if (lista[j] === lista[i]) {
          apariciones++;
        }
      }
      if (apariciones > 1) {
        repetidosDistintos++;
      }
    }
  }
  return repetidosDistintos;
}

// =========================================================
// CONECTORES CON VALIDACIÓN DE ENTRADA NO VÁLIDA
// =========================================================
function ejecutarE1() {
  const n = validarYConvertirEntero(document.getElementById('in-E1').value);
  if (n === null) return mostrarSalida('out-E1', 'Entrada no válida: ingrese un número entero.', true);
  mostrarSalida('out-E1', tablaMultiplicar(n), false);
}

function ejecutarE2() {
  const n = validarYConvertirEntero(document.getElementById('in-E2').value);
  if (n === null || n < 0) return mostrarSalida('out-E2', 'Entrada no válida: ingrese un entero positivo.', true);
  mostrarSalida('out-E2', contarDigitosPares(n), false);
}

function ejecutarE3() {
  const n = validarYConvertirEntero(document.getElementById('in-E3').value);
  if (n === null || n <= 0) return mostrarSalida('out-E3', 'Entrada no válida: ingrese un entero mayor a 0.', true);
  mostrarSalida('out-E3', esNumeroPerfecto(n), false);
}

function ejecutarE4() {
  const b = validarYConvertirEntero(document.getElementById('in-E4-a').value);
  const e = validarYConvertirEntero(document.getElementById('in-E4-b').value);
  if (b === null || e === null || e < 0) return mostrarSalida('out-E4', 'Entrada no válida: base entera y exponente >= 0.', true);
  mostrarSalida('out-E4', calcularPotencia(b, e), false);
}

function ejecutarE5() {
  const n = validarYConvertirEntero(document.getElementById('in-E5').value);
  if (n === null || n < 0) return mostrarSalida('out-E5', 'Entrada no válida: ingrese un entero positivo.', true);
  mostrarSalida('out-E5', convertirABinario(n), false);
}

function ejecutarC1() {
  const t = document.getElementById('in-C1').value;
  if (!textoNoVacio(t)) return mostrarSalida('out-C1', 'Entrada no válida: ingrese una frase.', true);
  mostrarSalida('out-C1', contarPalabrasConVocal(t), false);
}

function ejecutarC2() {
  const t = document.getElementById('in-C2').value;
  if (!textoNoVacio(t)) return mostrarSalida('out-C2', 'Entrada no válida: ingrese un texto.', true);
  mostrarSalida('out-C2', cifrarSiguienteLetra(t), false);
}

function ejecutarC3() {
  const t = document.getElementById('in-C3').value;
  if (!textoNoVacio(t)) return mostrarSalida('out-C3', 'Entrada no válida: ingrese un texto.', true);
  mostrarSalida('out-C3', eliminarVocales(t), false);
}

function ejecutarC4() {
  const t = document.getElementById('in-C4').value;
  if (!textoNoVacio(t)) return mostrarSalida('out-C4', 'Entrada no válida: ingrese una frase.', true);
  mostrarSalida('out-C4', palabraMasCorta(t), false);
}

function ejecutarC5() {
  const p1 = document.getElementById('in-C5-a').value;
  const p2 = document.getElementById('in-C5-b').value;
  if (!textoNoVacio(p1) || !textoNoVacio(p2)) return mostrarSalida('out-C5', 'Entrada no válida: ingrese ambas palabras.', true);
  mostrarSalida('out-C5', sonAnagramas(p1, p2), false);
}

function ejecutarL1() {
  const lista = validarYConvertirLista(document.getElementById('in-L1').value);
  if (lista === null) return mostrarSalida('out-L1', 'Entrada no válida: ingrese enteros separados por coma.', true);
  mostrarSalida('out-L1', sumarParesEImpares(lista), false);
}

function ejecutarL2() {
  const lista = validarYConvertirLista(document.getElementById('in-L2').value);
  if (lista === null) return mostrarSalida('out-L2', 'Entrada no válida: ingrese enteros separados por coma.', true);
  mostrarSalida('out-L2', calcularRango(lista), false);
}

function ejecutarL3() {
  const lista = validarYConvertirLista(document.getElementById('in-L3').value);
  if (lista === null) return mostrarSalida('out-L3', 'Entrada no válida: ingrese enteros separados por coma.', true);
  mostrarSalida('out-L3', obtenerCuadrados(lista), false);
}

function ejecutarL4() {
  const lista = validarYConvertirLista(document.getElementById('in-L4').value);
  if (lista === null) return mostrarSalida('out-L4', 'Entrada no válida: ingrese enteros separados por coma.', true);
  mostrarSalida('out-L4', estaOrdenada(lista), false);
}

function ejecutarL5() {
  const lista = validarYConvertirLista(document.getElementById('in-L5').value);
  if (lista === null) return mostrarSalida('out-L5', 'Entrada no válida: ingrese enteros separados por coma.', true);
  mostrarSalida('out-L5', contarValoresRepetidos(lista), false);
}

// =========================================================
// PARTE B: INTEGRACIÓN CON OPENAI (3 BOTONES CON IA)
// =========================================================
const CATALOGO_EJERCICIOS = {
  E1: { modulo: 'Enteros', enunciado: 'Tabla de multiplicar: Mostrar la tabla del n, de n×1 a n×10.', fn: tablaMultiplicar },
  E2: { modulo: 'Enteros', enunciado: 'Dígitos pares: Contar cuántos dígitos pares tiene un entero positivo (solo aritmética).', fn: contarDigitosPares },
  E3: { modulo: 'Enteros', enunciado: 'Número perfecto: Indicar si la suma de sus divisores propios es igual al número.', fn: esNumeroPerfecto },
  E4: { modulo: 'Enteros', enunciado: 'Potencia: Calcular base^exponente con un ciclo (sin ** ni Math.pow).', fn: calcularPotencia },
  E5: { modulo: 'Enteros', enunciado: 'Binario: Convertir un entero a binario con divisiones sucesivas entre 2.', fn: convertirABinario },
  C1: { modulo: 'Cadenas', enunciado: 'Palabras con vocal: Contar cuántas palabras empiezan con vocal.', fn: contarPalabrasConVocal },
  C2: { modulo: 'Cadenas', enunciado: 'Cifrado: Reemplazar cada letra por la siguiente del alfabeto (z -> a).', fn: cifrarSiguienteLetra },
  C3: { modulo: 'Cadenas', enunciado: 'Eliminar vocales: Mostrar el texto sin vocales.', fn: eliminarVocales },
  C4: { modulo: 'Cadenas', enunciado: 'Palabra más corta: Mostrar la palabra más corta de una frase (si empatan, la primera).', fn: palabraMasCorta },
  C5: { modulo: 'Cadenas', enunciado: 'Anagramas: Indicar si dos palabras tienen exactamente las mismas letras.', fn: sonAnagramas },
  L1: { modulo: 'Listas', enunciado: 'Suma de pares e impares por separado.', fn: sumarParesEImpares },
  L2: { modulo: 'Listas', enunciado: 'Rango: Diferencia entre el mayor y el menor (sin Math.max/min).', fn: calcularRango },
  L3: { modulo: 'Listas', enunciado: 'Cuadrados: Nueva lista con el cuadrado de cada elemento.', fn: obtenerCuadrados },
  L4: { modulo: 'Listas', enunciado: '¿Está ordenada?: Indicar si la lista está en orden de menor a mayor.', fn: estaOrdenada },
  L5: { modulo: 'Listas', enunciado: 'Valores repetidos: Cuántos valores distintos aparecen más de una vez.', fn: contarValoresRepetidos }
};

function actualizarVistaCodigo() {
  const clave = document.getElementById('selector-ejercicio').value;
  const item = CATALOGO_EJERCICIOS[clave];
  document.getElementById('codigo-actual').textContent = item.fn.toString();
}

async function consultarIA(tipoBoton) {
  const apiKey = document.getElementById('openai-key').value.trim();
  const clave = document.getElementById('selector-ejercicio').value;
  const cajaRespuesta = document.getElementById('respuesta-ia');

  if (!apiKey) {
    cajaRespuesta.innerHTML = '<span class="error-text">⚠️ Error: Por favor ingresa tu API Key de OpenAI antes de consultar.</span>';
    return;
  }

  const ejercicio = CATALOGO_EJERCICIOS[clave];
  if (!ejercicio) {
    cajaRespuesta.innerHTML = '<span class="error-text">⚠️ Error: No hay un ejercicio válido seleccionado.</span>';
    return;
  }

  const codigoFuente = ejercicio.fn.toString();
  let prompt = '';

  if (tipoBoton === 'explicar') {
    prompt = `Actúa como tutor de Programación I. Explica paso a paso en español y de forma clara para un estudiante de Programación 1 el siguiente ejercicio y su código en JavaScript:\n\nEnunciado (${clave}): ${ejercicio.enunciado}\n\nCódigo:\n${codigoFuente}`;
  } else if (tipoBoton === 'nuevo') {
    prompt = `Genera un ejercicio nuevo en español del módulo "${ejercicio.modulo}" con el mismo tema y nivel de dificultad que Programación 1 (usando solo ciclos, condicionales e índices básicos en JavaScript). Incluye el enunciado, un ejemplo de entrada y su salida esperada.`;
  } else if (tipoBoton === 'pruebas') {
    prompt = `Para el siguiente enunciado de Programación 1:\n"${ejercicio.enunciado}"\n\nGenera exactamente 3 casos de prueba en español: 1) Uno normal, 2) Uno límite, y 3) Uno inválido. Indica claramente la entrada y la salida esperada de cada caso.`;
  }

  cajaRespuesta.textContent = 'Consultando a la IA...';

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + apiKey
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'Eres un asistente docente de Programación 1. Responde siempre en español de manera clara y concisa.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.5
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const detalle = errorData.error ? errorData.error.message : ('HTTP ' + response.status);
      throw new Error(detalle);
    }

    const data = await response.json();
    cajaRespuesta.textContent = data.choices[0].message.content;
  } catch (error) {
    cajaRespuesta.innerHTML = '<span class="error-text">❌ Error al consultar la API: ' + error.message + '</span>';
  }
}

actualizarVistaCodigo();
