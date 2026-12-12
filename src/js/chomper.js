import jsonMejoras from '/json/mejoras';
import jsonChomps from '/json/chomps';
import jsonNoticias from '/json/noticias';

import { estado } from '/js/logica'
import { mostrarPopup} from '/js/popup'

let currentIndex = 0;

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
  return mejora.costoBase * Math.pow(multiplicador, cantidad);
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
  document.querySelector('#mcpc').textContent = formato(estado.mcpc, true);
}

export function agregarChomps(cantidad) {
  estado.chompis += cantidad;

  mostrarChomps();
  actualizarCP();
  actualizarMejoras();
  cambiarChomp();
}

/**
 * Función para ser llamada cuando se haga clic sobre el chompito y
 * aumenta la cantidad de chomps
 */
export function chompear() {
  estado.chompis += estado.mcpc;
  mostrarChomps();
  actualizarCP();
  actualizarMejoras();
  cambiarChomp();
}

function renderPeluche(mejora) {
  const habitat = document.querySelector('#habitat');

  const img = document.createElement('img');

  const x = Math.random() * 85;
  const y = 15 + Math.random() * 70;
  img.style.left = `${x}%`;
  img.style.top = `${y}%`;

  const index = Math.floor(Math.random() * mejora.lista.length);
  img.src = mejora.lista[index];
  habitat.appendChild(img);
}

/**
 * Función que se llama cuando se clica en una mejora y descuenta los
 * chomps necesarios y da la recompensa de chomps correspondiente
 *
 * @param {string} dataId El identificador de la mejora
 */
export function mejorar(dataId) {
  const mejora = jsonMejoras.find(m => m.id === dataId);

  const costo = obtenerCosto(dataId);

  if (estado.chompis - costo >= 0) {
    estado.chompis -= costo;
    estado.mejoras[dataId]++;
    estado.mcpc += mejora.mcpc;
    estado.acps += mejora.acps;
    renderPeluche(mejora);
  }

  mostrarChomps();
  actualizarMejoras();
  actualizarCP();
  cambiarChomp();
}

export function cambiarChomp() {
  const chomp = document.createElement('img');
  let i = 2
  if(estado.chompis < 1000) {
    i = 0;
    // mostrarPopup({
    //   titulo: "Nuevo habitante",
    //   imagen: "/res/img/asuka-langley.png",
    //   texto: "Asuka ha llegado al hábitat."
    // });
  }
  else if(estado.chompis < 100000) i = 1

  chomp.alt = jsonChomps[i].alt;
  chomp.draggable = false;
  chomp.src = jsonChomps[i].src;

  if(i !== currentIndex) {
    const clicable = document.querySelector('#clicable');
    clicable.replaceChild(chomp, clicable.querySelector('img'));
    currentIndex = i
  }
}

export function cambiarNoticia() {
  const index = Math.floor(Math.random() * jsonNoticias.length);

  const noticia = document.createElement('p');
  noticia.innerText = jsonNoticias[index];

  let div = document.querySelector('#noticias');
  div.replaceChild(noticia, div.querySelector('p'));
}

export function renderHabitat() {
  const habitat = document.querySelector('#habitat');

  for (const [id, cantidad] of Object.entries(estado.mejoras)) {
    for (let i = 0; i < cantidad; i++) {
      const img = document.createElement('img');

      const x = Math.random() * 85;
      const y = 15 + Math.random() * 70;
      img.style.left = `${x}%`;
      img.style.top = `${y}%`;

      const mejora = jsonMejoras.find(m => m.id === id);
      const index = Math.floor(Math.random() * mejora.lista.length);
      img.src = mejora.lista[index];
      habitat.appendChild(img);
    }
  }
}
