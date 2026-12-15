import jsonMejoras from '/json/mejoras';
import jsonChomps from '/json/chomps';
import jsonNoticias from '/json/noticias';
import jsonBonos from '/json/bonos';

import { estado } from '/js/logica'
import { mostrarPopup, vocaloidPopup, textoPopup } from '/js/popup'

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
  switch (dataId) {
    case 'mari': multiplicador = 1.12;
      break;
    case 'kaworu': multiplicador = 1.14;
      break;
    case 'asuka': multiplicador = 1.15;
      break;
    case 'rei': multiplicador = 1.17;
      break;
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
export function chompear(e) {
  const ganados = estado.mcpc;
  agregarChomps(ganados);

  let audio;
  switch (estado.chomperActual) {
    case 0:
      audio = new Audio('/res/sound/gible.mp3');
      break;
    case 1:
      audio = new Audio('/res/sound/gabite.weba');
      break;
    case 2:
      audio = new Audio('/res/sound/garchomp.weba');
      break;
  }
  audio.volume = 0.2;
  audio.play();

  textoPopup(
    `+${ganados}`,
    e.clientX,
    e.clientY
  );

  if (!estado.logros.veloz && document.querySelectorAll('.popup-notificacion').length > 10) {
    estado.logros.veloz = 1;
    mostrarPopup({
      titulo: 'Alto ahí velocista',
      imagen: '/res/img/veloz.jpg',
      texto: 'No vayas a romperte una pierna que ya eres más viejo que ayer.'
    });
  }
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
    if (estado.mejoras[dataId] === 0 && estado.logros[dataId] === 0) {
      let info = { titulo: '', imagen: '', texto: '' };
      switch (dataId) {
        case 'mari':
          info.titulo = `¡Mari ha llegado!`,
            info.imagen = '/res/img/mari-u.png',
            info.texto = '¡Feliz cumpleaños! ¿Qué tal si dejamos las responsabilidades para mañana y nos divertimos un poquito hoy?'
          estado.logros.mari = 1
          break;
        case 'kaworu':
          info.titulo = `¡Kaworu ha llegado!`,
            info.imagen = '/res/img/kaworu-u.png',
            info.texto = 'Si el amor es el primer impulso, entonces espero que este nuevo año esté lleno de motivos para sonreír. Feliz cumpleaños.'
          estado.logros.kaworu = 1
          break;
        case 'asuka':
          info.titulo = `¡Asuka ha llegado!`,
            info.imagen = '/res/img/asuka-langley.png',
            info.texto = 'Hmph. ¡Feliz cumpleaños, idiota! ¡No creas que me tomé la molestia de venir solo para felicitarte!... Bueno, quizá un poquito.'
          estado.logros.asuka = 1
          break;
        case 'rei':
          info.titulo = `¡Rei ha llegado!`,
            info.imagen = '/res/img/rei-u.png',
            info.texto = 'Hoy es tu cumpleaños. He calculado que deberías sonreír al menos una vez. ¿Fanta?'
          estado.logros.rei = 1
          break;
      }
      mostrarPopup({
        titulo: info.titulo,
        imagen: info.imagen,
        texto: info.texto
      });
    }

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

const evoAudio = new Audio('/res/sound/evo.weba');
evoAudio.volume = 0.3;
export async function cambiarChomp() {
  const chomp = document.createElement('img');
  let i = 2;
  if (estado.chompis < 1000) {
    i = 0;

    if (!estado.logros.gible && estado.chomperActual) {
      estado.logros.gible = 1;
      mostrarPopup({
        titulo: '¿Gible? ¿De nuevo?',
        imagen: '/res/img/gible.png',
        texto: 'Guau, has involucionado a tu pokémon. ¡Eres increíble!'
      });
    }
  }
  else if (estado.chompis < 60000) {
    i = 1;

    if (estado.logros.gabite === 0) {
      estado.logros.gabite = 1;
      mostrarPopup({
        titulo: 'Gabite está listo',
        imagen: '/res/img/gabite.png',
        texto: '¡Mira cuánto has crecido! Ya estás un paso más cerca de convertirte en una auténtica bestia. ¡Sigue así!'
      });
    }
  } else if (estado.chompis < 100000) {
    i = 2;

    if (!estado.logros.garchomp) {
      estado.logros.garchomp = 1;
      mostrarPopup({
        titulo: 'Gar-Gar-Garchomp',
        imagen: '/res/img/garchomp.png',
        texto: 'Psst... ¡Oye, tú! ¡Sí, tú! ¿Quieres ver mi Garchomp? ¡Es la criatura más impresionante después de ti!'
      });
    }
  } else {
    if (!estado.logros.cumple) {
      estado.logros.cumple = 1;
      mostrarPopup({
        titulo: 'Otanjoubi omedetou',
        imagen: '/res/img/omedetou.gif',
        texto: 'Se ha detectado un incremento extraordinario de felicidad en el sector. Motivo: ¡ES TU CUMPLEAÑOS! ¡FELICIDADES! (Por si no entiendes japo, arriba dice "que chingue su madre el America").'
      });
    }
  }

  chomp.alt = jsonChomps[i].alt;
  chomp.draggable = false;
  chomp.src = jsonChomps[i].src;

  if (i !== estado.chomperActual) {
    const clicable = document.querySelector('#clicable');
    clicable.classList.add('evolucion-a');

    if (evoAudio.ended || evoAudio.currentTime === 0) {
      evoAudio.currentTime = 0;
      evoAudio.play();
    }

    function evolucion(e) {
      if (e.animationName == 'pokemonBrillo') {
        clicable.classList.remove('evolucion-a');
        clicable.replaceChild(chomp, clicable.querySelector('img'));
        clicable.classList.add('evolucion-d');
      }
      if (e.animationName == 'pokemonParpadeo') {
        clicable.classList.remove('evolucion-d');
        clicable.removeEventListener('animationed', evolucion);
      }
    }

    clicable.addEventListener('animationend', evolucion);
    estado.chomperActual = i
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

const tetoAudio = new Audio('/res/sound/teto.weba');
tetoAudio.loop = true;
const mikuAudio = new Audio('/res/sound/miku.weba');
mikuAudio.loop = true;
export async function prepararBono() {
  if (Math.random() < 0.93) return;

  let mensaje = '¡Bono!';
  let bono;
  let audio;
  const selection = !Math.floor(Math.random() * 2)

  if (selection) {
    bono = jsonBonos.teto;
    mensaje = '+20% CPC';
    audio = tetoAudio;
  } else {
    bono = jsonBonos.hatsune;
    mensaje = '+10% Chomps';
    audio = mikuAudio;
  }
  audio.currentTime = 0;
  audio.play();

  try {
    if (await vocaloidPopup(bono.src, mensaje)) {
      if (!estado.logros.teto && selection) {
        estado.logros.teto = 1;
        mostrarPopup({
          titulo: 'Poootetotetoteto',
          imagen: '/res/img/teto.png',
          texto: '¡Cuidado!, no te vaya a plastar una roca gigante. Le pasó a un primo.'
        });
      } else if (!estado.logros.miku && selection) {
        estado.logros.miku = 1;
        mostrarPopup({
          titulo: 'Mikudayo',
          imagen: '/res/img/miku.png',
          texto: 'arattatta yaribidabirin raba rittan rindan renradou maba ribbabba baribbari bariri ribiribi risuten rendadou'
        });
      }

      estado.acps += Math.floor(estado.acps * bono.mul);
      estado.mcpc += Math.floor(estado.mcpc * bono.mul);

      agregarChomps(Math.floor(estado.chompis * bono.sum));
    }
  } finally {
    audio.pause();
    audio.currentTime = 0;
  }
}
