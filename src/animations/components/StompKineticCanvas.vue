<!--
========
Componente Vue 3 ultra-leve para renderizar sequências do motor StompKinetic v4.
Suporta BPM, pulso de câmera, aberturas pré-texto, transições reais e modos de reprodução.
========
-->
<template>
  <div
    class="stomp-kinetic-palco"
    :style="{ height: `${altura}px`, cursor: ehInterativo ? 'pointer' : 'default' }"
    @mouseenter="aoEntrarMouse"
    @mouseleave="aoSairMouse"
    @click="aoClicar"
  >
    <canvas ref="canvasRef" class="stomp-kinetic-canvas" />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
  criarMotorStomp,
  type InstanciaStomp,
  type StompModoReproducao,
  type StompSlide,
} from "@/animations/motor/stompKinetic";

interface Props {
  slides: StompSlide[];
  velocidade?: number;
  bpm?: number;
  pulsoCamera?: boolean;
  altura?: number;
  fonte?: string;
  mostrarProgresso?: boolean;
  mostrarContador?: boolean;
  modo?: StompModoReproducao;
  pausarAoHover?: boolean;
  clicarParaAvancar?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  velocidade: 1,
  bpm: undefined,
  pulsoCamera: false,
  altura: 320,
  fonte: undefined,
  mostrarProgresso: true,
  mostrarContador: true,
  modo: "pausarAoClicar",
  pausarAoHover: false,
  clicarParaAvancar: false,
});

const emit = defineEmits<{
  (e: "mudar-slide", indice: number, slide: StompSlide): void;
  (e: "terminar"): void;
}>();

const canvasRef = ref<HTMLCanvasElement | null>(null);
let motor: InstanciaStomp | null = null;

// Define cursor interativo apenas quando há ação de clique configurada
const ehInterativo = computed(
  () => props.modo === "pausarAoClicar" || props.clicarParaAvancar
);

/**
 * Recebe: nada (lê as props atuais do componente).
 * Devolve: objeto StompConfig pronto para o motor.
 * Por que é usada: centraliza a configuração usada no mount e no watch reativo.
 */
function montarConfig() {
  return {
    slides: props.slides,
    velocidade: props.velocidade,
    bpm: props.bpm,
    pulsoCamera: props.pulsoCamera,
    fonte: props.fonte,
    mostrarProgresso: props.mostrarProgresso,
    mostrarContador: props.mostrarContador,
    modo: props.modo,
    aoMudarSlide: (i: number, s: StompSlide) => emit("mudar-slide", i, s),
    aoTerminar: () => emit("terminar"),
  };
}

/**
 * Recebe: nada.
 * Devolve: nada.
 * Por que é usada: pausa a reprodução ao passar o mouse somente se pausarAoHover estiver ativo.
 */
function aoEntrarMouse() {
  if (props.pausarAoHover) motor?.pausar();
}

/**
 * Recebe: nada.
 * Devolve: nada.
 * Por que é usada: retoma a reprodução ao tirar o mouse somente se pausarAoHover estiver ativo.
 */
function aoSairMouse() {
  if (props.pausarAoHover) motor?.retomar();
}

/**
 * Recebe: nada.
 * Devolve: nada.
 * Por que é usada: trata o clique no palco conforme o modo ativo (avançar, pausar/retomar ou ignorar).
 */
function aoClicar() {
  if (props.clicarParaAvancar) {
    motor?.avancar();
    return;
  }
  if (props.modo === "pausarAoClicar") {
    motor?.alternarPausa();
  }
}

onMounted(() => {
  if (!canvasRef.value) return;
  motor = criarMotorStomp(canvasRef.value, montarConfig());
});

watch(
  () => [
    props.slides,
    props.velocidade,
    props.bpm,
    props.pulsoCamera,
    props.fonte,
    props.mostrarProgresso,
    props.mostrarContador,
    props.modo,
  ],
  () => {
    motor?.atualizarConfig(montarConfig());
  },
  { deep: true }
);

onBeforeUnmount(() => {
  motor?.destruir();
  motor = null;
});

defineExpose({
  pausar: () => motor?.pausar(),
  retomar: () => motor?.retomar(),
  alternarPausa: () => motor?.alternarPausa() ?? false,
  avancar: () => motor?.avancar(),
  voltar: () => motor?.voltar(),
  reiniciar: () => motor?.reiniciar(),
  irParaSlide: (indice: number) => motor?.irParaSlide(indice),
  renderizarEm: (tempoSegundos: number) => motor?.renderizarEm(tempoSegundos),
  obterEstado: () => motor?.obterEstado() ?? null,
});
</script>

<style scoped>
.stomp-kinetic-palco {
  position: relative;
  width: 100%;
  overflow: hidden;
  user-select: none;
}

.stomp-kinetic-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>