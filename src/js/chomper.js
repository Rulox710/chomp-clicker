import jsonMejoras from '/json/mejoras';
import { estado } from '/js/logica'

/**
 * Le da formato a los números muy grandes
 *
 * @param {number} numero
 * @returns
 */
function formato(numero, decimales) {
  if (numero >= 1e6 || decimales) {
    return new Intl.NumberFormat(
      'es-MX', { notation: 'compact', maximumFractionDigits: 2 }
    ).format(numero);
  }
  return Math.floor(numero).toLocaleString('es-MX');
}

function obtenerCosto(dataId) {
  const mejora = jsonMejoras.find(m => m.id === dataId);
  const cantidad = estado.mejoras[mejora.id] || 0;
  let multiplicador = 0;
  switch(dataId) {
    case 'mari': multiplicador = 1.12;
    case 'kaworu': multiplicador = 1.14;
    case 'asuka': multiplicador = 1.15;
    case 'rei': multiplicador = 1.17;
  }
  return mejora.costoBase * Math.pow(multiplicador, cantidad + 1);
}

/**
 * Función que actualiza todos los elementos en la tienda de mejoras
 * para mostrar su costo y cantidad correspondiente
 */
function actualizarMejoras() {
  const botones = document.querySelectorAll('#mejoras .lista button');
  for (const boton of botones) {
    const costo = obtenerCosto(boton.getAttribute('data-id'));
    const mejora = jsonMejoras.find(m => m.id === boton.getAttribute('data-id'));
    const cantidad = estado.mejoras[mejora.id] || 0;

    if (estado.chompis < costo) boton.disabled = true;
    else boton.disabled = false;

    let span = boton.querySelector('.costo');
    span.textContent = formato(costo, false);
    span = boton.querySelector('.cantidad');
    span.textContent = formato(cantidad, false);
  }
}

/**
 * Función que se llama para cambiar los chomps visibles en la interfaz
 */
function mostrarChomps() {
  document.querySelector('#contador').textContent = formato(estado.chompis, false);
}

/**
 * Función para actualizar el estado de cuántos chomps se obtienen por
 * segundo y por clic
 */
function actualizarCP() {
  document.querySelector('#acps').textContent = formato(estado.acps, true);
  document.querySelector('#mcpc').textContent = formato(estado.mcpc, false);
}

export function agregarChomps(cantidad) {
  estado.chompis += cantidad;

  mostrarChomps();
  actualizarMejoras();
}

/**
 * Función para ser llamada cuando se haga clic sobre el chompito y
 * aumenta la cantidad de chomps
 */
export function chompear() {
  estado.chompis += estado.mcpc;
  mostrarChomps();
  actualizarMejoras();
}

/**
 * Función que se llama cuando se clica en una mejora y descuenta los
 * chomps necesarios y da la recompensa de chomps correspondiente
 *
 * @param {string} dataId El identificador de la mejora
 */
export function mejorar(dataId) {
  const mejora = jsonMejoras.find(m => m.id === dataId);

  const costo = obtenerCosto(data-id);

  if (estado.chompis - costo >= 0) {
    estado.chompis -= costo;
    estado.mejoras[dataId]++;
    estado.mcpc += mejora.mcpc;
    estado.acps += mejora.acps;
  }

  mostrarChomps();
  actualizarMejoras();
  actualizarCP();
}
