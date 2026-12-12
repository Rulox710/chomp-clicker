export function mostrarPopup({titulo = '', imagen = '', texto = ''}) {

  const overlay = document.createElement('div');
  overlay.className = 'popup-overlay';

  const popup = document.createElement('div');
  popup.className = 'popup';

  popup.innerHTML = `
    <button class="cerrar-popup">✕</button>

    <h2 class="popup-title">${titulo}</h2>

    ${
      imagen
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
    if (e.target === overlay) {
      cerrar();
    }
  });

  // ESC
  document.addEventListener('keydown', function escListener(e) {
    if (e.key === 'Escape') {
      cerrar();
      document.removeEventListener('keydown', escListener);
    }
  });
}
