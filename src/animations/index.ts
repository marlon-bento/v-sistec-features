/*
========
Ponto de entrada do módulo animations da biblioteca v-sistec-features.
Exporta os componentes CenaVivaCanvas, StompKineticCanvas e os motores Vivo2D e StompKinetic.
========
*/
import CenaVivaCanvas from './components/CenaVivaCanvas.vue';
import StompKineticCanvas from './components/StompKineticCanvas.vue';

export {
  CenaVivaCanvas,
  StompKineticCanvas
};

export * from './motor/stompKinetic';
export * from './motor/vivo2d';