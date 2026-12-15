import { agregarChomps, cambiarNoticia, renderHabitat, prepararBono } from '/js/chomper';

const STORAGE_KEY = 'chomp-clicker-state';

const estadoInicial = {
  chompis: 0,
  mcpc: 1,
  acps: 0,
  chomperActual: 0,

  mejoras: {
    mari: 0,
    kaworu: 0,
    asuka: 0,
    rei: 0
  },

  logros: {
    veloz: 0,
    mari: 0,
    kaworu: 0,
    asuka: 0,
    rei: 0,
    teto: 0,
    miku: 0,
    gible: 0,
    gabite: 0,
    garchomp: 0,
    cumple: 0
  }
};

function cargarEstado() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (!guardado) {
      return structuredClone(estadoInicial);
    }

    const datos = JSON.parse(guardado);
    return {
      ...estadoInicial,
      ...datos,
      mejoras: {
        ...estadoInicial.mejoras,
        ...(datos.mejoras || {})
      },
      logros: {
        ...estadoInicial.logros,
        ...(datos.logros || {})
      }
    };
  } catch (error) {
    console.error('Error al cargar el estado:', error);
    return structuredClone(estadoInicial);
  }
}

function guardarEstado() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(estado));
  } catch (error) {
    console.error('Error al guardar el estado:', error);
  }
}

export var estado = cargarEstado();

export function itsShowTime() {
  agregarChomps(0);
  renderHabitat();

  let lastTick = Date.now();
  setInterval(() => {
    const now = Date.now();
    const dt = (now - lastTick) / 1000;
    lastTick = now;
    const gain = estado.acps * dt;
    if (gain > 0) agregarChomps(gain);
    document.title = `${Math.floor(estado.chompis)} chomps | Chomp Clicker`;
  }, 1000);

  setInterval(() => {
    prepararBono();
  }, 7000);

  setInterval(() => {
    cambiarNoticia();
    guardarEstado();
  }, 10000);
}

window.addEventListener('beforeunload', () => {
  guardarEstado();
});

document.querySelector('#reinicio button').addEventListener('click', () => {
  if (confirm("¿Seguro que quieres reiniciar la partida?")) {
    localStorage.removeItem(STORAGE_KEY);
    estado = cargarEstado();
    location.reload();
  }
});
