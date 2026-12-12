import { inyectarNoticias, inyectarChomp, inyectarMejoras } from '/js/inyeccion';
import { chompear } from '/js/chomper';
import { itsShowTime } from '/js/logica';

inyectarNoticias();
inyectarChomp();
inyectarMejoras();

window.chompear = chompear;

itsShowTime();
