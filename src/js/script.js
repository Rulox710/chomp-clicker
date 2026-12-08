import { inyectarNoticias, inyectarChomp, inyectarMejoras, inyectarTiendas } from '/js/inyeccion';
import { chompear } from '/js/chomper';
import { itsShowTime } from '/js/logica';

inyectarNoticias();
inyectarChomp();
inyectarMejoras();
inyectarTiendas();

window.chompear = chompear;

itsShowTime();
