/**
 * Una función para crear un popup con un título, una imagen y un texto
 *
 * @param {{string, string, string}} {titulo, imagen, texto}
 */
export function mostrarPopup({ titulo = '', imagen = '', texto = '' }) {

  const overlay = document.createElement('div');
  overlay.className = 'popup-overlay';

  const popup = document.createElement('div');
  popup.className = 'popup';

  popup.innerHTML = `
    <button class="cerrar-popup">✕</button>

    <h2 class="popup-title">${titulo}</h2>

    ${imagen
      ? `<img class="popup-image" src="${imagen}" alt="${titulo}">`
      : ""
    }

    <p class="popup-text">${texto}</p>
  `;

  overlay.appendChild(popup);
  document.body.appendChild(overlay);

  function cerrar() {
    overlay.remove();
  }

  popup.querySelector('.cerrar-popup').addEventListener('click', cerrar);

  // Click fuera
  overlay.addEventListener('click', (e) => {
    setTimeout(() => {
      if (e.target === overlay) {
        cerrar();
      }
    }, 5000);

  });

  // ESC
  document.addEventListener('keydown', function escListener(e) {
    if (e.key === 'Escape') {
      cerrar();
      document.removeEventListener('keydown', escListener);
    }
  });
}

export function vocaloidPopup(src, mensaje) {
  return new Promise(resolve => {
    const main = document.querySelector('main');

    const img = document.createElement('img');
    img.src = src;
    img.classList.add('vocaloid');

    let resuelto = false;

    img.onload = () => {
      const x = Math.random() * (main.clientWidth - img.width);
      const y = Math.random() * (main.clientHeight - img.height);

      img.style.left = `${x}px`;
      img.style.top = `${y}px`;
    };

    const finalizar = resultado => {
      if (resuelto) return;

      resuelto = true;
      img.remove();
      resolve(resultado);
    };

    img.addEventListener('click', (e) => {
      img.style.animation = 'none';
      textoPopup(mensaje, e.clientX, e.clientY);
      finalizar(true);
    });

    img.addEventListener('animationend', () => {
      finalizar(false);
    });

    main.appendChild(img);
  });
}

export function textoPopup(texto, x, y) {
  const p = document.createElement('p');

  p.textContent = texto;
  p.classList.add('popup-notificacion');

  p.style.left = `${x}px`;
  p.style.top = `${y}px`;

  document.body.appendChild(p);

  p.addEventListener('animationend', () => {
    p.remove();
  });
}
