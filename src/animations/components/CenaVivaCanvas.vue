<!-- ==========================================================================
     componentes/CenaVivaCanvas.vue
     Componente Vue 3 otimizado para renderizar cenas do motor Vivo2D:
     - Só roda o loop requestAnimationFrame quando está na área visível
     - Pausa automaticamente quando a aba fica em segundo plano
     - Respeita prefers-reduced-motion e faz cache do contexto 2D
     ========================================================================== -->
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue';
import {
  type ControladorCena,
  type DefinicaoCena,
  type MapaSprites,
  carregarSprites,
  limitar
} from '@/animations/motor/vivo2d';

interface Props {
  cena: DefinicaoCena;
  spritesUrls?: Record<string, string>;
  inicioScroll?: number;
  fimScroll?: number;
  progressoManual?: number | null;
  modoFisica?: boolean;
  debugRig?: boolean;
  altura?: number;
}

const props = withDefaults(defineProps<Props>(), {
  spritesUrls: () => ({}),
  inicioScroll: 0.1,
  fimScroll: 0.85,
  progressoManual: null,
  modoFisica: false,
  debugRig: false,
  altura: 340
});

const containerRef = ref<HTMLDivElement | null>(null);
const canvasRef = ref<HTMLCanvasElement | null>(null);

let controlador: ControladorCena | null = null;
let ctxCache: CanvasRenderingContext2D | null = null;
let sprites: MapaSprites = {};
let frameId: number | null = null;
let observadorResize: ResizeObserver | null = null;
let observadorVisibilidade: IntersectionObserver | null = null;

let estaVisivel = false;
let mouseListenerAtivo = false;
let movimentoReduzido = false;

let largura = 480;
let alturaAtual = props.altura;
let rectLeft = 0;
let progressoAlvo = 0;
let progressoSuave = 0;
let mouseX = 240;
let mouseY = 160;
let mouseVx = 0;
let ultimoMs = performance.now();

function ajustarCanvas(): void {
  const wrap = containerRef.value;
  const canvas = canvasRef.value;
  if (!wrap || !canvas) return;

  if (!ctxCache) {
    ctxCache = canvas.getContext('2d');
  }
  if (!ctxCache) return;

  const r = wrap.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  largura = Math.max(240, Math.round(r.width));
  alturaAtual = Math.max(200, Math.round(r.height));
  rectLeft = r.left;

  canvas.width = largura * dpr;
  canvas.height = alturaAtual * dpr;
  ctxCache.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctxCache.lineCap = 'round';
  ctxCache.lineJoin = 'round';
  ctxCache.imageSmoothingEnabled = true;
  ctxCache.imageSmoothingQuality = 'high';
}

function atualizarScroll(): void {
  if (props.progressoManual !== null) {
    progressoAlvo = limitar(props.progressoManual);
    return;
  }

  const wrap = containerRef.value;
  if (!wrap) return;
  const r = wrap.getBoundingClientRect();
  rectLeft = r.left;

  const vh = window.innerHeight || 800;
  const bruto = limitar((vh - r.top) / (vh + r.height * 0.35));
  const faixa = Math.max(0.05, props.fimScroll - props.inicioScroll);
  progressoAlvo = limitar((bruto - props.inicioScroll) / faixa);
}

function desenharFrameUnico(dt = 0.016, agora = performance.now()): void {
  if (!controlador || !ctxCache) return;
  controlador.desenhar({
    ctx: ctxCache,
    largura,
    altura: alturaAtual,
    progresso: movimentoReduzido ? (props.progressoManual ?? 1) : progressoSuave,
    tempo: agora / 1000,
    dt,
    mouseX,
    mouseY,
    mouseVx,
    modoFisica: props.modoFisica,
    debugRig: props.debugRig,
    sprites
  });
}

function aoMoverMouseGlobal(e: MouseEvent): void {
  const novoX = e.clientX - rectLeft;
  mouseVx = limitar(novoX - mouseX, -40, 40);
  mouseX = novoX;
  mouseY = e.clientY - (containerRef.value?.getBoundingClientRect().top ?? 0);
}

function ativarMouse(ativo: boolean): void {
  if (ativo && !mouseListenerAtivo) {
    window.addEventListener('mousemove', aoMoverMouseGlobal, { passive: true });
    mouseListenerAtivo = true;
  } else if (!ativo && mouseListenerAtivo) {
    window.removeEventListener('mousemove', aoMoverMouseGlobal);
    mouseListenerAtivo = false;
  }
}

function iniciarLoop(): void {
  if (frameId !== null || movimentoReduzido || !estaVisivel || document.hidden) return;
  ultimoMs = performance.now();
  ativarMouse(true);
  frameId = requestAnimationFrame(loop);
}

function pausarLoop(): void {
  if (frameId !== null) {
    cancelAnimationFrame(frameId);
    frameId = null;
  }
  ativarMouse(false);
}

function loop(agora: number): void {
  if (!estaVisivel || document.hidden || movimentoReduzido) {
    pausarLoop();
    return;
  }

  const dt = Math.min(0.05, (agora - ultimoMs) / 1000);
  ultimoMs = agora;

  const fatorLerp = 1 - Math.exp(-11 * dt);
  progressoSuave += (progressoAlvo - progressoSuave) * fatorLerp;
  desenharFrameUnico(dt, agora);

  mouseVx *= 0.85;
  frameId = requestAnimationFrame(loop);
}

function aoMudarVisibilidadeAba(): void {
  if (document.hidden) {
    pausarLoop();
  } else if (estaVisivel) {
    atualizarScroll();
    iniciarLoop();
  }
}

function aoClicarCanvas(e: MouseEvent): void {
  if (!controlador?.aoClicar || !containerRef.value) return;
  const r = containerRef.value.getBoundingClientRect();
  controlador.aoClicar(e.clientX - r.left, e.clientY - r.top, largura, alturaAtual);
  if (movimentoReduzido) desenharFrameUnico();
}

function aoPressionar(e: PointerEvent): void {
  if (!controlador?.aoPressionar || !containerRef.value) return;
  const r = containerRef.value.getBoundingClientRect();
  if (controlador.aoPressionar(e.clientX - r.left, e.clientY - r.top)) {
    containerRef.value.setPointerCapture(e.pointerId);
  }
}

function aoMoverPointer(e: PointerEvent): void {
  if (!controlador?.aoMover || !containerRef.value) return;
  const r = containerRef.value.getBoundingClientRect();
  controlador.aoMover(e.clientX - r.left, e.clientY - r.top);
}

function aoSoltar(): void {
  controlador?.aoSoltar?.();
}

watch(
  () => props.spritesUrls,
  (urls) => {
    sprites = carregarSprites(urls);
  },
  { immediate: true, deep: true }
);

watch(
  () => props.cena,
  (novaCena) => {
    controlador = novaCena.criar();
    if (movimentoReduzido) desenharFrameUnico();
  },
  { immediate: true }
);

watch(
  () => [props.progressoManual, props.inicioScroll, props.fimScroll],
  () => {
    atualizarScroll();
    if (movimentoReduzido) desenharFrameUnico();
  }
);

onMounted(() => {
  movimentoReduzido =
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  ajustarCanvas();
  atualizarScroll();
  progressoSuave = progressoAlvo;
  desenharFrameUnico();

  observadorResize = new ResizeObserver(() => {
    ajustarCanvas();
    atualizarScroll();
    if (!frameId) desenharFrameUnico();
  });
  if (containerRef.value) observadorResize.observe(containerRef.value);

  observadorVisibilidade = new IntersectionObserver(
    (entries) => {
      const visivel = entries.some((entry) => entry.isIntersecting);
      estaVisivel = visivel;
      if (visivel) {
        atualizarScroll();
        iniciarLoop();
      } else {
        pausarLoop();
      }
    },
    { rootMargin: '80px 0px' }
  );
  if (containerRef.value) observadorVisibilidade.observe(containerRef.value);

  window.addEventListener('scroll', atualizarScroll, { passive: true });
  document.addEventListener('visibilitychange', aoMudarVisibilidadeAba);
});

onBeforeUnmount(() => {
  pausarLoop();
  observadorResize?.disconnect();
  observadorVisibilidade?.disconnect();
  window.removeEventListener('scroll', atualizarScroll);
  document.removeEventListener('visibilitychange', aoMudarVisibilidadeAba);
});
</script>

<template>
  <div
    ref="containerRef"
    class="cena-viva-palco"
    :style="{ height: `${altura}px` }"
    @click="aoClicarCanvas"
    @pointerdown="aoPressionar"
    @pointermove="aoMoverPointer"
    @pointerup="aoSoltar"
    @pointercancel="aoSoltar"
  >
    <canvas ref="canvasRef" class="cena-viva-canvas" />
  </div>
</template>

<style scoped>
.cena-viva-palco {
  position: relative;
  width: 100%;
  border-radius: 18px;
  border: 1px solid #cbd5e1;
  overflow: hidden;
  background: #ffffff;
  user-select: none;
  cursor: pointer;
}

.cena-viva-canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>