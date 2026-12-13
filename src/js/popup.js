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
