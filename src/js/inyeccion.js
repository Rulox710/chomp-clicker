import jsonNoticias from '/json/noticias';
import jsonChomps from '/json/chomps';
import jsonMejoras from '/json/mejoras';

import { estado } from '/js/logica'
import { mejorar } from './chomper';

export function inyectarNoticias() {
  const noticia = document.createElement('p');
  noticia.innerText = jsonNoticias[0];


  let div = document.querySelector('#noticias');
  div.replaceChild(noticia, div.querySelector('p'));
}

export function inyectarChomp() {
  const chomp = document.createElement('img');
  chomp.alt = jsonChomps[estado.chomperActual].alt;
  chomp.draggable = false;
  chomp.src = jsonChomps[estado.chomperActual].src;


  let div = document.querySelector('#clicable');
  div.replaceChild(chomp, div.querySelector('img'));
}

export function inyectarMejoras() {
  const div = document.querySelector('#mejoras .lista');

  for (const mejora of jsonMejoras) {
    const elemento = document.createElement('li');

    const boton = document.createElement('button');
    boton.setAttribute('class', 'item');
    boton.setAttribute('type', 'button');
    boton.setAttribute('data-id', mejora.id);
    boton.disabled = true;
    boton.onclick = () => mejorar(mejora.id);

    const imagen = document.createElement('img');
    imagen.alt = mejora.id;
    imagen.draggable = false;
    imagen.src = mejora.src;

    const texto = document.createElement('span');
    texto.setAttribute('class', 'texto');

    const name = document.createElement('span');
    name.setAttribute('class', 'nombre');
    name.innerText = mejora.nombre;

    const desc = document.createElement('span');
    desc.setAttribute('class', 'desc');
    desc.innerText = mejora.desc;

    const costo = document.createElement('span');
    costo.setAttribute('class', 'costo');
    costo.innerText = mejora.costoBase;

    const cantidad = document.createElement('span');
    cantidad.setAttribute('class', 'cantidad');
    cantidad.innerText = 0;


    elemento.appendChild(boton);
    boton.append(imagen, texto, cantidad);
    texto.append(name, desc, costo);
    div.append(elemento);
  }
}
