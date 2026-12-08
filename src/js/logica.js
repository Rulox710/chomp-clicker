import { agregarChomps } from "/js/chomper";

export const estado = {
  chompis: 0,
  mcpc: 1,
  acps: 0,

  mejoras: {
    mari: 0,
    kaworu: 0,
    asuka: 0,
    rei: 0
  }
}

export function itsShowTime() {
  let lastTick = Date.now();
  setInterval(() => {
    const now = Date.now();
    const dt = (now - lastTick) / 1000;
    lastTick = now;
    const gain = estado.acps * dt;
    if (gain > 0) {
      agregarChomps(gain);
    }
  }, 1000);
}
