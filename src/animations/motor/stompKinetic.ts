/* ============================================================================
   motor/stompKinetic.ts
   Motor ultra-leve de Stomp Kinetic Typography & Candy AMV v4 — Director's Cut.
   - 100% compatível com v1, v2 e v3 (nenhuma quebra de API)
   - 54 efeitos de entrada fluidos (originais + Candy + AMV + 3D + tipografia)
   - 40 aberturas pré-texto cinematográficas (tiroDisparo, katanaCorte, tintaCaindo,
     portalDr, chicleteEstoura, claqueteCinema, raioTrovao, balaDoce e mais!)
   - 25 transições reais entre slides (estrelaExpande, tintaEscorre, xadreza,
     flashBranco, estilhaco, relogioVarre, portasAbrem e mais!)
   - 10 formas geométricas, 7 fundos, 22 paletas (+ custom), 7 layouts,
     destaque inline *palavra*, sincronia BPM, pulsoCamera e renderizarEm(t)
   ============================================================================ */

export type StompEfeito =
  // Originais (v1 — 14)
  | 'slam' | 'slideEsq' | 'slideDir' | 'cortina' | 'giro90' | 'split' | 'flash'
  | 'wipeDiag' | 'stack' | 'outlineZoom' | 'boxPop' | 'shakeBeat' | 'ladoALado' | 'degrau'
  // Impacto & Cinético (v2 — 5)
  | 'elastico' | 'zoomExplosao' | 'quedaLivre' | 'estilingue' | 'batidaDupla'
  // Tipografia & Revelação (v2 — 7)
  | 'maquina' | 'letrasOnda' | 'embaralhar' | 'recorteCentro' | 'marcaTexto' | 'vazadoPreenchido' | 'espelho'
  // Espacial & Energia (v2 — 4)
  | 'giro3D' | 'perspectiva' | 'glitch' | 'letreiro'
  // Candy & AMV (v3 — 6)
  | 'candyPop' | 'whipPan' | 'neonPulso' | 'fatiado' | 'borracha' | 'carimbo'
  // Director's Cut (v4 — 18)
  | 'acordeao' | 'domino' | 'arcoIrisTexto' | 'tridimensional' | 'ondasTexto' | 'puloCorda'
  | 'magnetico' | 'cortinaLetras' | 'roloCacaNiquel' | 'balancoPendulo' | 'explosaoConfete'
  | 'sublinhadoVivo' | 'ecoTriplo' | 'zoomSoco' | 'girarLetras' | 'bolhaTexto'
  | 'desenhoContorno' | 'terremoto';

export type StompAbertura =
  // Clássicas (v3 — 10)
  | 'nenhuma' | 'tintaCaindo' | 'pontoExplode' | 'linhaCorta' | 'bolhasCandy'
  | 'cuboGira' | 'ondaLiquida' | 'fitaRisca' | 'miraTrava' | 'espiral'
  // Ação & AMV (v4 — 10)
  | 'tiroDisparo' | 'katanaCorte' | 'meteoroQueda' | 'raioTrovao' | 'portalDr'
  | 'shurikenGira' | 'socoImpacto' | 'fogueteDecola' | 'bombaRelogio' | 'flechaAlvo'
  // Candy, Pop & Acapella (v4 — 10)
  | 'balaDoce' | 'coracaoPulsa' | 'estrelaCadente' | 'chicleteEstoura' | 'arcoIris'
  | 'confeteCanhao' | 'nuvemChuva' | 'pirulitoGira' | 'sorrisoPisca' | 'discoVinil'
  // Tech, Cinema & Criativos (v4 — 10)
  | 'claqueteCinema' | 'olhoAbre' | 'ampulheta' | 'ondaAudio' | 'radarVarre'
  | 'prismaLuz' | 'pincelada' | 'origamiDobra' | 'carregando100' | 'fitaCassete';

export type StompTransicao =
  // Clássicas (v3 — 10)
  | 'corte' | 'empurrarEsq' | 'empurrarCima' | 'cortinaCor' | 'circuloExpande'
  | 'zoomAtravessa' | 'persiana' | 'cruzFade' | 'giroPan' | 'estilhaco'
  // Director's Cut (v4 — 15)
  | 'empurrarDir' | 'empurrarBaixo' | 'diamanteExpande' | 'estrelaExpande' | 'coracaoExpande'
  | 'xadreza' | 'relogioVarre' | 'portasAbrem' | 'cortinaDupla' | 'ondaTransicao'
  | 'blocosQueda' | 'zoomGiro' | 'flashBranco' | 'glitchCorte' | 'tintaEscorre';

export type StompTemaNome =
  | 'claro' | 'escuro' | 'azul' | 'ciano' | 'navy' | 'branco'
  | 'esmeralda' | 'coral' | 'ambar' | 'violeta' | 'editorial' | 'terminal'
  | 'sunset' | 'oceano' | 'grafite' | 'rubi'
  | 'candyRosa' | 'candyMenta' | 'candyUva' | 'candyLimao' | 'amvPop' | 'vapor';

export interface StompPaletaCustom {
  bg: string;
  fg: string;
  acc: string;
  ghost?: string;
  bg2?: string;
  extras?: string[];
}

export type StompTema = StompTemaNome | StompPaletaCustom;
export type StompLayout = 'auto' | 'empilhado' | 'lado-a-lado' | 'dividido-horizontal' | 'dividido-vertical' | 'canto-editorial' | 'destaque-numero';
export type StompForma = 'nenhuma' | 'circulos' | 'grade' | 'triangulos' | 'hexagono' | 'ondas' | 'raios' | 'faixas' | 'particulas' | 'moldura';
export type StompFundo = 'solido' | 'gradiente' | 'radial' | 'dividido' | 'listras' | 'pontos' | 'gradeTech';
export type StompCurva = 'outCubic' | 'outQuint' | 'outBack' | 'outElastic' | 'spring' | 'outBounce' | 'inOutCubic' | 'outExpo' | 'linear';
export type StompContinuo = 'nenhum' | 'flutuar' | 'pulsar' | 'inclinar' | 'zoomLento';
export type StompSaida = 'corte' | 'fade' | 'zoomOut' | 'deslizarCima' | 'encolher';
export type StompAlinhamento = 'centro' | 'esquerda' | 'direita';
export type StompModoReproducao = 'pausarAoClicar' | 'infinito' | 'umaVez';

export interface StompSlide {
  texto: string | string[];
  subtitulo?: string;
  etiqueta?: string;
  efeito: StompEfeito;
  abertura?: StompAbertura;
  transicao?: StompTransicao;
  duracaoTransicao?: number;
  tema?: StompTema;
  duracao?: number;
  batidas?: number;
  /** Fração do slide usada na entrada do texto (0.14 a 0.78, padrão: 0.36) */
  velocidadeEntrada?: number;
  /** Fração do slide dedicada à abertura pré-texto (0.12 a 0.65, padrão: 0.34) */
  duracaoAbertura?: number;
  /** Ponto da abertura (0 a 1) em que o texto começa a entrar (padrão: 0.66; 1 = só após terminar) */
  sobreposicaoAbertura?: number;
  /** Fração do slide (0.60 a 0.96) em que a saída começa (padrão: 0.85) */
  inicioSaida?: number;
  /** Multiplicador de velocidade da forma geométrica animada (padrão: 1) */
  velocidadeForma?: number;
  layout?: StompLayout;
  tamanhoMax?: number;
  forma?: StompForma;
  corForma?: string;
  opacidadeForma?: number;
  fundo?: StompFundo;
  curva?: StompCurva;
  continuo?: StompContinuo;
  saida?: StompSaida;
  alinhamento?: StompAlinhamento;
  subtituloPosicao?: 'base' | 'topo';
  contorno?: boolean;
  sombra?: boolean;
  quebraAutomatica?: boolean;
}

export interface StompConfig {
  slides: StompSlide[];
  velocidade?: number;
  bpm?: number;
  pulsoCamera?: boolean;
  mostrarProgresso?: boolean;
  mostrarContador?: boolean;
  /** Modo de reprodução: 'pausarAoClicar' (padrão), 'infinito' (sem pausa/clique) ou 'umaVez' (para no final) */
  modo?: StompModoReproducao;
  fonte?: string;
  aoMudarSlide?: (indice: number, slide: StompSlide) => void;
  aoAtualizarFrame?: (tempoAtual: number, duracaoTotal: number) => void;
  aoTerminar?: () => void;
}

export interface StompEstado {
  indiceAtual: number;
  totalSlides: number;
  pausado: boolean;
  tempoAtual: number;
  duracaoTotal: number;
  progressoSlide: number;
  progressoTotal: number;
}

export interface InstanciaStomp {
  pausar: () => void;
  retomar: () => void;
  alternarPausa: () => boolean;
  avancar: () => void;
  voltar: () => void;
  reiniciar: () => void;
  irParaSlide: (indice: number) => void;
  renderizarEm: (tempoSegundos: number) => void;
  obterEstado: () => StompEstado;
  atualizarConfig: (novaConfig: StompConfig) => void;
  destruir: () => void;
}

export const STOMP_PALETAS: Record<StompTemaNome, Required<StompPaletaCustom>> = {
  claro: { bg: '#f8fafc', bg2: '#e2e8f0', fg: '#182334', acc: '#0c5aa6', ghost: 'rgba(24, 35, 52, 0.08)', extras: ['#0c5aa6', '#38bdf8', '#182334'] },
  escuro: { bg: '#0f172a', bg2: '#1e293b', fg: '#ffffff', acc: '#38bdf8', ghost: 'rgba(56, 189, 248, 0.14)', extras: ['#38bdf8', '#818cf8', '#f472b6'] },
  azul: { bg: '#0c5aa6', bg2: '#073b6e', fg: '#ffffff', acc: '#38bdf8', ghost: 'rgba(255, 255, 255, 0.14)', extras: ['#38bdf8', '#bae6fd', '#ffffff'] },
  ciano: { bg: '#38bdf8', bg2: '#0ea5e9', fg: '#0f172a', acc: '#ffffff', ghost: 'rgba(15, 23, 42, 0.12)', extras: ['#ffffff', '#0f172a', '#fde047'] },
  navy: { bg: '#182334', bg2: '#0f172a', fg: '#38bdf8', acc: '#ffffff', ghost: 'rgba(255, 255, 255, 0.09)', extras: ['#38bdf8', '#ffffff', '#60a5fa'] },
  branco: { bg: '#ffffff', bg2: '#f1f5f9', fg: '#0c5aa6', acc: '#182334', ghost: 'rgba(12, 90, 166, 0.1)', extras: ['#0c5aa6', '#182334', '#38bdf8'] },
  esmeralda: { bg: '#064e3b', bg2: '#022c22', fg: '#ecfdf5', acc: '#34d399', ghost: 'rgba(52, 211, 153, 0.15)', extras: ['#34d399', '#a7f3d0', '#fde047'] },
  coral: { bg: '#18181b', bg2: '#27272a', fg: '#fafafa', acc: '#fb7185', ghost: 'rgba(251, 113, 133, 0.16)', extras: ['#fb7185', '#f43f5e', '#fde047'] },
  ambar: { bg: '#1c1917', bg2: '#292524', fg: '#fef3c7', acc: '#f59e0b', ghost: 'rgba(245, 158, 11, 0.16)', extras: ['#f59e0b', '#fbbf24', '#fb7185'] },
  violeta: { bg: '#1e1b4b', bg2: '#312e81', fg: '#f5f3ff', acc: '#a78bfa', ghost: 'rgba(167, 139, 250, 0.16)', extras: ['#a78bfa', '#f472b6', '#38bdf8'] },
  editorial: { bg: '#f5f0e6', bg2: '#e7dfd0', fg: '#1c1917', acc: '#dc2626', ghost: 'rgba(28, 25, 23, 0.09)', extras: ['#dc2626', '#1c1917', '#f59e0b'] },
  terminal: { bg: '#090d0a', bg2: '#111c14', fg: '#dcfce7', acc: '#22c55e', ghost: 'rgba(34, 197, 94, 0.15)', extras: ['#22c55e', '#4ade80', '#38bdf8'] },
  sunset: { bg: '#2e1065', bg2: '#7c2d12', fg: '#fff7ed', acc: '#fb923c', ghost: 'rgba(251, 146, 60, 0.18)', extras: ['#fb923c', '#f43f5e', '#facc15'] },
  oceano: { bg: '#083344', bg2: '#164e63', fg: '#ecfeff', acc: '#22d3ee', ghost: 'rgba(34, 211, 238, 0.15)', extras: ['#22d3ee', '#38bdf8', '#a7f3d0'] },
  grafite: { bg: '#1e293b', bg2: '#0f172a', fg: '#f8fafc', acc: '#a3e635', ghost: 'rgba(163, 230, 53, 0.15)', extras: ['#a3e635', '#38bdf8', '#facc15'] },
  rubi: { bg: '#881337', bg2: '#4c0519', fg: '#fff1f2', acc: '#fda4af', ghost: 'rgba(253, 164, 175, 0.16)', extras: ['#fda4af', '#fb7185', '#fde047'] },
  candyRosa: { bg: '#ff4d8d', bg2: '#e11d74', fg: '#fff5f8', acc: '#fde047', ghost: 'rgba(255, 255, 255, 0.22)', extras: ['#fde047', '#38bdf8', '#ffffff', '#a7f3d0'] },
  candyMenta: { bg: '#a7f3d0', bg2: '#6ee7b7', fg: '#064e3b', acc: '#fb7185', ghost: 'rgba(6, 78, 59, 0.12)', extras: ['#fb7185', '#f59e0b', '#064e3b', '#818cf8'] },
  candyUva: { bg: '#c4b5fd', bg2: '#a78bfa', fg: '#2e1065', acc: '#ec4899', ghost: 'rgba(46, 16, 101, 0.12)', extras: ['#ec4899', '#fde047', '#38bdf8', '#ffffff'] },
  candyLimao: { bg: '#d9f99d', bg2: '#bef264', fg: '#14532d', acc: '#0284c7', ghost: 'rgba(20, 83, 45, 0.12)', extras: ['#0284c7', '#f43f5e', '#14532d', '#f59e0b'] },
  amvPop: { bg: '#09090b', bg2: '#18181b', fg: '#ffffff', acc: '#facc15', ghost: 'rgba(250, 204, 21, 0.16)', extras: ['#facc15', '#ff4d8d', '#22d3ee', '#a3e635'] },
  vapor: { bg: '#120428', bg2: '#2d0b59', fg: '#e0f2fe', acc: '#ff2a85', ghost: 'rgba(255, 42, 133, 0.18)', extras: ['#ff2a85', '#00f5d4', '#facc15', '#a78bfa'] },
};

const FONTE_PADRAO = 'Inter, system-ui, -apple-system, sans-serif';
const ALFABETO_SCRAMBLE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+';
const CORES_ARCO_IRIS = ['#ff4d8d', '#fb923c', '#facc15', '#34d399', '#38bdf8', '#a78bfa'];

function clamp(v: number, min = 0, max = 1): number { return Math.max(min, Math.min(max, v)); }
function easeOutCubic(t: number): number { return 1 - Math.pow(1 - t, 3); }
function easeOutQuint(t: number): number { return 1 - Math.pow(1 - t, 5); }
function easeInOutCubic(t: number): number { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function easeOutBack(t: number): number { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }
function easeOutElastic(t: number): number {
  if (t <= 0) return 0; if (t >= 1) return 1;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
}
function easeSpring(t: number): number {
  if (t <= 0) return 0; if (t >= 1) return 1;
  return 1 - Math.exp(-7.5 * t) * Math.cos(t * Math.PI * 3.2);
}
function easeOutBounce(t: number): number {
  const n1 = 7.5625, d1 = 2.75;
  if (t < 1 / d1) return n1 * t * t;
  if (t < 2 / d1) { const u = t - 1.5 / d1; return n1 * u * u + 0.75; }
  if (t < 2.5 / d1) { const u = t - 2.25 / d1; return n1 * u * u + 0.9375; }
  const u = t - 2.625 / d1; return n1 * u * u + 0.984375;
}
function easeOutExpo(t: number): number { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); }

function aplicarCurva(t: number, curva?: StompCurva): number {
  const u = clamp(t);
  switch (curva) {
    case 'outCubic': return easeOutCubic(u);
    case 'outBack': return easeOutBack(u);
    case 'outElastic': return easeOutElastic(u);
    case 'spring': return easeSpring(u);
    case 'outBounce': return easeOutBounce(u);
    case 'inOutCubic': return easeInOutCubic(u);
    case 'outExpo': return easeOutExpo(u);
    case 'linear': return u;
    case 'outQuint':
    default: return easeOutQuint(u);
  }
}

function retanguloArredondado(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const raio = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + raio, y);
  ctx.arcTo(x + w, y, x + w, y + h, raio);
  ctx.arcTo(x + w, y + h, x, y + h, raio);
  ctx.arcTo(x, y + h, x, y, raio);
  ctx.arcTo(x, y, x + w, y, raio);
  ctx.closePath();
}

function caminhoEstrela(ctx: CanvasRenderingContext2D, cx: number, cy: number, pontas: number, rExt: number, rInt: number, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < pontas * 2; i++) {
    const r = i % 2 === 0 ? rExt : rInt;
    const a = rot + (i * Math.PI) / pontas;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function caminhoCoracao(ctx: CanvasRenderingContext2D, cx: number, cy: number, tam: number) {
  ctx.beginPath();
  ctx.moveTo(cx, cy + tam * 0.35);
  ctx.bezierCurveTo(cx - tam * 0.95, cy - tam * 0.25, cx - tam * 0.55, cy - tam * 0.95, cx, cy - tam * 0.35);
  ctx.bezierCurveTo(cx + tam * 0.55, cy - tam * 0.95, cx + tam * 0.95, cy - tam * 0.25, cx, cy + tam * 0.35);
  ctx.closePath();
}

function resolverPaleta(tema?: StompTema): Required<StompPaletaCustom> {
  if (!tema) return STOMP_PALETAS.escuro;
  if (typeof tema === 'string') return STOMP_PALETAS[tema] ?? STOMP_PALETAS.escuro;
  return {
    bg: tema.bg,
    bg2: tema.bg2 ?? tema.acc,
    fg: tema.fg,
    acc: tema.acc,
    ghost: tema.ghost ?? 'rgba(148, 163, 184, 0.16)',
    extras: tema.extras ?? [tema.acc, tema.fg, tema.bg2 ?? tema.acc],
  };
}

function corExtra(pal: Required<StompPaletaCustom>, idx: number): string {
  return pal.extras[idx % pal.extras.length] ?? pal.acc;
}

function textoLimpo(linha: string): string { return linha.replace(/\*/g, ''); }

function analisarSegmentos(linha: string): { texto: string; destaque: boolean }[] {
  if (!linha.includes('*')) return [{ texto: linha, destaque: false }];
  return linha.split(/(\*[^*]+\*)/g).filter(Boolean).map((p) => (
    p.startsWith('*') && p.endsWith('*') && p.length > 2
      ? { texto: p.slice(1, -1), destaque: true }
      : { texto: p, destaque: false }
  ));
}

function normalizarLinhas(texto: string | string[], quebraAutomatica = true): string[] {
  if (Array.isArray(texto)) return texto.map((t) => t.trim()).filter(Boolean);
  const brutas = texto.split('\n').map((t) => t.trim()).filter(Boolean);
  if (!quebraAutomatica || brutas.length > 1) return brutas;
  const unica = brutas[0] ?? '';
  if (textoLimpo(unica).length <= 20 || !unica.includes(' ')) return brutas;
  const palavras = unica.split(/\s+/);
  const metade = Math.ceil(palavras.length / 2);
  return [palavras.slice(0, metade).join(' '), palavras.slice(metade).join(' ')];
}

function calcularFonte(larguraDisp: number, linhas: string[], maxPx = 52): number {
  const maior = linhas.reduce((m, l) => Math.max(m, textoLimpo(l).length), 1);
  return Math.max(13, Math.min(maxPx, Math.floor((larguraDisp * 0.84) / Math.max(maior * 0.61, 1))));
}

function resolverLayout(slide: StompSlide, qtd: number): Exclude<StompLayout, 'auto'> {
  if (slide.layout && slide.layout !== 'auto') return slide.layout;
  if (slide.efeito === 'ladoALado' && qtd >= 2) return 'dividido-vertical';
  if (slide.efeito === 'split' && qtd >= 2) return 'dividido-horizontal';
  return 'empilhado';
}

function desenharFundo(ctx: CanvasRenderingContext2D, w: number, h: number, pal: Required<StompPaletaCustom>, fundo: StompFundo, tempoGlobal: number) {
  if (fundo === 'gradiente') {
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.bg); grad.addColorStop(1, pal.bg2);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h); return;
  }
  ctx.fillStyle = pal.bg; ctx.fillRect(0, 0, w, h);
  if (fundo === 'radial') {
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    grad.addColorStop(0, pal.acc); grad.addColorStop(1, 'transparent');
    ctx.save(); ctx.globalAlpha = 0.24; ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h); ctx.restore();
  } else if (fundo === 'dividido') {
    ctx.save(); ctx.fillStyle = pal.bg2; ctx.beginPath();
    ctx.moveTo(w * 0.58, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(w * 0.36, h);
    ctx.closePath(); ctx.fill(); ctx.restore();
  } else if (fundo === 'listras') {
    ctx.save(); ctx.strokeStyle = pal.ghost; ctx.lineWidth = 14;
    const passo = 38, offset = (tempoGlobal * 30) % passo;
    for (let x = -h; x < w + h; x += passo) {
      ctx.beginPath(); ctx.moveTo(x + offset, 0); ctx.lineTo(x + offset - h * 0.75, h); ctx.stroke();
    }
    ctx.restore();
  } else if (fundo === 'pontos') {
    ctx.save(); ctx.fillStyle = pal.ghost;
    for (let y = 12; y < h; y += 22) {
      for (let x = 12; x < w; x += 22) { ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();
  } else if (fundo === 'gradeTech') {
    ctx.save(); ctx.strokeStyle = pal.ghost; ctx.lineWidth = 1;
    for (let x = 30; x < w; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 30; y < h; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    const scanY = ((tempoGlobal * 60) % (h + 40)) - 20;
    ctx.fillStyle = pal.acc; ctx.globalAlpha = 0.16; ctx.fillRect(0, scanY, w, 2.5);
    ctx.restore();
  }
}

function desenharForma(ctx: CanvasRenderingContext2D, w: number, h: number, forma: StompForma, cor: string, opacidade: number, eOut: number, tNorm: number, tempoGlobal: number) {
  if (forma === 'nenhuma') return;
  const cx = w * 0.5, cy = h * 0.5, minDim = Math.min(w, h);
  ctx.save();
  ctx.strokeStyle = cor; ctx.fillStyle = cor;
  ctx.globalAlpha = clamp(opacidade, 0.05, 1) * clamp(0.2 + eOut * 0.9);
  switch (forma) {
    case 'circulos': {
      ctx.lineWidth = 2;
      for (let i = 1; i <= 3; i++) {
        const r = minDim * (0.18 * i) * (0.85 + 0.15 * eOut) + Math.sin(tempoGlobal * 2.2 + i) * 4;
        ctx.beginPath(); ctx.arc(cx, cy, Math.max(4, r), 0, Math.PI * 2); ctx.stroke();
      }
      const ang = tempoGlobal * 1.25, rOrb = minDim * 0.36;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * rOrb, cy + Math.sin(ang) * rOrb, 4.5, 0, Math.PI * 2);
      ctx.arc(cx - Math.cos(ang) * rOrb, cy - Math.sin(ang) * rOrb, 3, 0, Math.PI * 2);
      ctx.fill(); break;
    }
    case 'grade': {
      const passo = 26, sx = (tempoGlobal * 14) % passo, sy = (tempoGlobal * 9) % passo;
      for (let y = -passo; y < h + passo; y += passo) {
        for (let x = -passo; x < w + passo; x += passo) { ctx.beginPath(); ctx.arc(x + sx, y + sy, 1.8, 0, Math.PI * 2); ctx.fill(); }
      }
      break;
    }
    case 'triangulos': {
      ctx.lineWidth = 2;
      const pos = [
        { x: w * 0.14, y: h * 0.24, r: minDim * 0.08, vel: 0.7 },
        { x: w * 0.86, y: h * 0.26, r: minDim * 0.06, vel: -0.9 },
        { x: w * 0.82, y: h * 0.78, r: minDim * 0.09, vel: 0.5 },
        { x: w * 0.18, y: h * 0.76, r: minDim * 0.055, vel: -0.6 },
      ];
      for (const p of pos) {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(tempoGlobal * p.vel + (1 - eOut) * 1.4);
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI * 2) / 3 - Math.PI / 2;
          if (k === 0) ctx.moveTo(Math.cos(a) * p.r, Math.sin(a) * p.r);
          else ctx.lineTo(Math.cos(a) * p.r, Math.sin(a) * p.r);
        }
        ctx.closePath(); ctx.stroke(); ctx.restore();
      }
      break;
    }
    case 'hexagono': {
      ctx.lineWidth = 2;
      for (let c = 0; c < 2; c++) {
        const r = minDim * (0.31 + c * 0.12) * (0.75 + 0.25 * eOut);
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(tempoGlobal * (c === 0 ? 0.35 : -0.22));
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI * 2) / 6;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath(); ctx.stroke(); ctx.restore();
      }
      break;
    }
    case 'ondas': {
      ctx.lineWidth = 2;
      for (let linha = 0; linha < 3; linha++) {
        const baseY = h * (0.28 + linha * 0.22), amp = 8 + linha * 4;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 10) {
          const y = baseY + Math.sin(x * 0.02 + tempoGlobal * (2.4 + linha * 0.4) + linha) * amp;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      break;
    }
    case 'raios': {
      ctx.lineWidth = 2;
      const rInt = minDim * 0.26, rExt = Math.max(w, h) * 0.72;
      for (let i = 0; i < 14; i++) {
        const a = (i * Math.PI * 2) / 14 + tempoGlobal * 0.22;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * rInt, cy + Math.sin(a) * rInt);
        ctx.lineTo(cx + Math.cos(a) * rExt, cy + Math.sin(a) * rExt);
        ctx.stroke();
      }
      break;
    }
    case 'faixas': {
      const larg = Math.max(12, minDim * 0.08), desloc = (1 - eOut) * 90;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-Math.PI * 0.18);
      ctx.fillRect(-w, -h * 0.38 - desloc, w * 2, larg);
      ctx.fillRect(-w, h * 0.34 + desloc, w * 2, larg * 0.6);
      ctx.restore(); break;
    }
    case 'particulas': {
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i < 16; i++) {
        const seed = i * 1.6180339;
        const px = ((Math.sin(seed * 3.7 + tempoGlobal * 0.35) * 0.5 + 0.5) * 0.9 + 0.05) * w;
        const py = ((Math.cos(seed * 2.3 + tempoGlobal * 0.29) * 0.5 + 0.5) * 0.84 + 0.08) * h;
        pts.push({ x: px, y: py });
        ctx.beginPath(); ctx.arc(px, py, 2.5 + (i % 3) * 0.7, 0, Math.PI * 2); ctx.fill();
      }
      ctx.lineWidth = 1;
      const lim = minDim * 0.34;
      for (let i = 0; i < pts.length; i++) {
        const pi = pts[i];
        if (!pi) continue;
        for (let j = i + 1; j < pts.length; j++) {
          const pj = pts[j];
          if (!pj) continue;
          const dx = pi.x - pj.x, dy = pi.y - pj.y;
          if (dx * dx + dy * dy < lim * lim) { ctx.beginPath(); ctx.moveTo(pi.x, pi.y); ctx.lineTo(pj.x, pj.y); ctx.stroke(); }
        }
      }
      break;
    }
    case 'moldura': {
      const m = Math.max(10, minDim * 0.06) + (1 - eOut) * 12, tam = Math.min(32, minDim * 0.14);
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(m, m + tam); ctx.lineTo(m, m); ctx.lineTo(m + tam, m);
      ctx.moveTo(w - m - tam, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + tam);
      ctx.moveTo(w - m, h - m - tam); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m - tam, h - m);
      ctx.moveTo(m + tam, h - m); ctx.lineTo(m, h - m); ctx.lineTo(m, h - m - tam);
      ctx.stroke();
      ctx.globalAlpha *= 0.6 + 0.4 * Math.sin(tNorm * Math.PI * 2);
      ctx.fillRect(cx - 12, m - 1, 24, 2); ctx.fillRect(cx - 12, h - m - 1, 24, 2);
      break;
    }
  }
  ctx.restore();
}

/**
 * Recebe: contexto 2D, dimensões, tipo de abertura (40 opções), paleta e progresso 0..1.
 * Devolve: nada (desenha mini-cena vetorial pré-texto que dispara/morph no texto).
 * Por que é usada: entrega aberturas cinematográficas e Candy AMV (tiro, katana, tinta, chiclete, portal, claquete...).
 */
function desenharAberturaPreTexto(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  abertura: StompAbertura,
  pal: Required<StompPaletaCustom>,
  pAb: number
) {
  if (abertura === 'nenhuma' || pAb <= 0 || pAb >= 1.15) return;
  const cx = w * 0.5, cy = h * 0.5, minDim = Math.min(w, h);
  const fadeFim = pAb > 0.72 ? 1 - clamp((pAb - 0.72) / 0.28) : 1;
  ctx.save();

  switch (abertura) {
    // ================= CLÁSSICAS v3 (9) =================
    case 'tintaCaindo': {
      const faseQueda = clamp(pAb / 0.52), faseSplash = clamp((pAb - 0.45) / 0.55);
      const gotas = [
        { x: cx - w * 0.22, atraso: 0.0, r: minDim * 0.055 },
        { x: cx, atraso: 0.07, r: minDim * 0.082 },
        { x: cx + w * 0.22, atraso: 0.03, r: minDim * 0.05 },
      ];
      ctx.fillStyle = pal.acc; ctx.globalAlpha = fadeFim;
      gotas.forEach((g) => {
        const pG = clamp((faseQueda - g.atraso) / (1 - g.atraso));
        if (pG <= 0 || faseSplash > 0.65) return;
        const y = -g.r + (cy + g.r) * (pG * pG), est = 1 + pG * 0.9;
        ctx.beginPath();
        ctx.moveTo(g.x - g.r * 0.55, y - g.r * 1.4 * est);
        ctx.quadraticCurveTo(g.x, y - g.r * 2.6 * est, g.x + g.r * 0.55, y - g.r * 1.4 * est);
        ctx.arc(g.x, y, g.r * (1 - faseSplash * 0.5), 0, Math.PI * 2);
        ctx.fill();
      });
      if (faseSplash > 0) {
        const eSp = easeOutQuint(faseSplash);
        const largPoca = w * 0.72 * eSp, altPoca = minDim * 0.16 * (1 - faseSplash * 0.78);
        retanguloArredondado(ctx, cx - largPoca * 0.5, cy - altPoca * 0.5, largPoca, Math.max(4, altPoca), 99);
        ctx.fill();
        for (let i = 0; i < 10; i++) {
          const ang = (i * Math.PI * 2) / 10 + 0.3, dist = eSp * minDim * (0.28 + (i % 3) * 0.12);
          const rr = (1 - faseSplash) * (4 + (i % 3) * 2.5);
          if (rr > 0.4) { ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist * 0.65, rr, 0, Math.PI * 2); ctx.fill(); }
        }
      }
      break;
    }
    case 'pontoExplode': {
      const pQ = clamp(pAb / 0.55), pPop = clamp((pAb - 0.52) / 0.48);
      if (pPop <= 0) {
        const y = -20 + (cy + 20) * easeOutBounce(pQ);
        ctx.fillStyle = pal.acc;
        ctx.beginPath(); ctx.arc(cx, y, minDim * 0.055 * (1 + Math.sin(pQ * Math.PI) * 0.25), 0, Math.PI * 2); ctx.fill();
      } else {
        const eP = easeOutExpo(pPop);
        ctx.strokeStyle = pal.acc; ctx.lineWidth = Math.max(1, 6 * (1 - pPop)); ctx.globalAlpha = 1 - pPop;
        ctx.beginPath(); ctx.arc(cx, cy, minDim * 0.55 * eP, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
          const ang = (i * Math.PI * 2) / 12, dist = eP * minDim * (0.35 + (i % 2) * 0.14);
          ctx.fillStyle = corExtra(pal, i);
          ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, (1 - pPop) * 6, 0, Math.PI * 2); ctx.fill();
        }
      }
      break;
    }
    case 'linhaCorta': {
      const eC = easeOutExpo(clamp(pAb / 0.62)), pAbre = clamp((pAb - 0.55) / 0.45);
      ctx.globalAlpha = 1 - pAbre; ctx.fillStyle = pal.acc;
      const larg = w * eC, esp = Math.max(2, 6 * (1 - pAbre));
      ctx.fillRect(0, cy - esp * 0.5, larg, esp);
      if (pAb < 0.68) { ctx.fillStyle = pal.fg; ctx.beginPath(); ctx.arc(larg, cy, 8 * (1 - pAb), 0, Math.PI * 2); ctx.fill(); }
      break;
    }
    case 'bolhasCandy': {
      const cores = [pal.extras[0] || pal.acc, pal.extras[1] || pal.fg, pal.bg];
      cores.forEach((cor, idx) => {
        const pC = clamp((pAb - idx * 0.15) / 0.7);
        if (pC <= 0) return;
        ctx.fillStyle = cor; ctx.globalAlpha = idx === 2 ? 1 : fadeFim;
        ctx.beginPath(); ctx.arc(cx, cy, Math.hypot(w, h) * 0.62 * easeOutQuint(pC), 0, Math.PI * 2); ctx.fill();
      });
      break;
    }
    case 'cuboGira': {
      const eC = easeOutBack(clamp(pAb / 0.68)), pFade = clamp((pAb - 0.62) / 0.38);
      const lado = minDim * 0.36 * eC * (1 + pFade * 0.8);
      ctx.translate(cx, cy); ctx.rotate(pAb * Math.PI * 1.25);
      ctx.strokeStyle = pal.acc; ctx.lineWidth = Math.max(1.5, 5 * (1 - pFade)); ctx.globalAlpha = 1 - pFade;
      ctx.strokeRect(-lado * 0.5, -lado * 0.5, lado, lado);
      ctx.fillStyle = pal.acc; ctx.globalAlpha = (1 - pFade) * 0.25;
      ctx.fillRect(-lado * 0.5, -lado * 0.5, lado, lado);
      break;
    }
    case 'ondaLiquida': {
      const nivel = pAb < 0.5 ? easeOutCubic(pAb / 0.5) : 1 - easeInOutCubic((pAb - 0.5) / 0.5);
      const yTopo = h * (1 - nivel * 1.05);
      ctx.fillStyle = pal.acc; ctx.globalAlpha = 0.88;
      ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 14) ctx.lineTo(x, yTopo + Math.sin(x * 0.025 + pAb * 14) * 16 * nivel);
      ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
      break;
    }
    case 'fitaRisca': {
      for (let i = 0; i < 3; i++) {
        const pF = clamp((pAb - i * 0.12) / 0.72);
        if (pF <= 0 || pF >= 1) continue;
        const pos = -w * 0.6 + easeInOutCubic(pF) * w * 2.2;
        ctx.save(); ctx.fillStyle = corExtra(pal, i); ctx.globalAlpha = 0.85 * Math.sin(pF * Math.PI);
        ctx.beginPath(); ctx.moveTo(pos, 0); ctx.lineTo(pos + w * 0.24, 0); ctx.lineTo(pos + w * 0.06, h); ctx.lineTo(pos - w * 0.18, h);
        ctx.closePath(); ctx.fill(); ctx.restore();
      }
      break;
    }
    case 'miraTrava': {
      const eM = easeOutExpo(clamp(pAb / 0.72)), r = minDim * (0.52 - 0.32 * eM);
      ctx.strokeStyle = pal.acc; ctx.lineWidth = 2.5; ctx.globalAlpha = fadeFim;
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(8, r), 0, Math.PI * 2); ctx.stroke();
      const cruz = r + 14;
      ctx.beginPath();
      ctx.moveTo(cx - cruz, cy); ctx.lineTo(cx - r * 0.45, cy);
      ctx.moveTo(cx + r * 0.45, cy); ctx.lineTo(cx + cruz, cy);
      ctx.moveTo(cx, cy - cruz); ctx.lineTo(cx, cy - r * 0.45);
      ctx.moveTo(cx, cy + r * 0.45); ctx.lineTo(cx, cy + cruz);
      ctx.stroke(); break;
    }
    case 'espiral': {
      const eEsp = easeOutCubic(pAb);
      ctx.strokeStyle = pal.acc; ctx.lineWidth = 3; ctx.globalAlpha = fadeFim;
      for (let i = 0; i < 4; i++) {
        const angIni = (i * Math.PI * 0.5) + eEsp * Math.PI * 2.2;
        ctx.beginPath(); ctx.arc(cx, cy, Math.max(4, minDim * (0.48 * (1 - eEsp * 0.78))), angIni, angIni + Math.PI * 0.35); ctx.stroke();
      }
      break;
    }

    // ================= AÇÃO & AMV v4 (10) =================
    case 'tiroDisparo': {
      // Blaster estilizado entra pela esquerda, dispara projétil luminoso que explode no centro virando o texto
      const pEnt = easeOutBack(clamp(pAb / 0.35));
      const pTiro = clamp((pAb - 0.32) / 0.36);
      const pImp = clamp((pAb - 0.62) / 0.38);
      const recuo = pTiro > 0 && pTiro < 0.45 ? Math.sin((pTiro / 0.45) * Math.PI) * 14 : 0;
      const gx = -50 + (w * 0.22 + 50) * pEnt - recuo;
      const gy = cy;
      const sc = minDim / 260;

      // Silhueta vetorial minimalista do blaster
      ctx.save();
      ctx.globalAlpha = fadeFim;
      ctx.translate(gx, gy);
      ctx.rotate(-recuo * 0.02);
      ctx.scale(sc, sc);
      ctx.fillStyle = pal.fg;
      retanguloArredondado(ctx, -28, -12, 64, 18, 4); ctx.fill(); // cano
      ctx.fillStyle = pal.acc;
      ctx.fillRect(10, -8, 22, 5); // detalhe neon no cano
      ctx.fillStyle = pal.fg;
      ctx.beginPath(); ctx.moveTo(-24, 5); ctx.lineTo(-4, 5); ctx.lineTo(-14, 34); ctx.lineTo(-32, 30); ctx.closePath(); ctx.fill(); // empunhadura
      // Flash de disparo na boca do cano
      if (pTiro > 0 && pTiro < 0.38) {
        const f = 1 - pTiro / 0.38;
        ctx.fillStyle = pal.acc;
        ctx.globalAlpha = f;
        caminhoEstrela(ctx, 44, -3, 6, 26 * f, 9 * f); ctx.fill();
      }
      ctx.restore();

      // Projétil + rastro veloz até o centro
      if (pTiro > 0 && pImp < 0.3) {
        const bx = gx + 36 * sc + (cx - (gx + 36 * sc)) * easeOutExpo(pTiro);
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 4; ctx.globalAlpha = 0.85 * (1 - pImp);
        ctx.beginPath(); ctx.moveTo(Math.max(gx + 36 * sc, bx - 70), gy - 3 * sc); ctx.lineTo(bx, gy - 3 * sc); ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.beginPath(); ctx.arc(bx, gy - 3 * sc, 5, 0, Math.PI * 2); ctx.fill();
      }

      // Explosão de impacto no centro revelando o texto
      if (pImp > 0) {
        const eI = easeOutQuint(pImp);
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 4 * (1 - pImp); ctx.globalAlpha = 1 - pImp;
        ctx.beginPath(); ctx.arc(cx, cy, minDim * 0.48 * eI, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI * 2) / 10, d = eI * minDim * 0.42;
          ctx.fillStyle = corExtra(pal, i);
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, (1 - pImp) * 5, 0, Math.PI * 2); ctx.fill();
        }
      }
      break;
    }

    case 'katanaCorte': {
      // Corte diagonal estilo anime com crescente luminoso e clarão na linha do corte
      const pSlash = easeOutExpo(clamp(pAb / 0.52));
      const pFade = clamp((pAb - 0.5) / 0.5);
      ctx.globalAlpha = 1 - pFade;
      ctx.strokeStyle = pal.acc;
      ctx.lineWidth = Math.max(2, 12 * (1 - pFade));
      ctx.beginPath();
      ctx.moveTo(w * 0.08, h * 0.88);
      ctx.quadraticCurveTo(cx - 20, cy - 30, w * 0.08 + w * 0.84 * pSlash, h * 0.88 - h * 0.76 * pSlash);
      ctx.stroke();
      // Núcleo branco da lâmina
      ctx.strokeStyle = pal.fg;
      ctx.lineWidth = Math.max(1, 4 * (1 - pFade));
      ctx.stroke();
      // Faíscas perpendiculares ao corte
      for (let i = 0; i < 8; i++) {
        const tPos = (i + 1) / 9;
        if (tPos > pSlash) continue;
        const sx = w * 0.08 + w * 0.84 * tPos;
        const sy = h * 0.88 - h * 0.76 * tPos;
        const dist = pFade * 36 * (i % 2 === 0 ? 1 : -1);
        ctx.fillStyle = corExtra(pal, i);
        ctx.beginPath(); ctx.arc(sx + dist * 0.7, sy + dist, (1 - pFade) * 4, 0, Math.PI * 2); ctx.fill();
      }
      break;
    }

    case 'meteoroQueda': {
      const pQueda = clamp(pAb / 0.55), pCratera = clamp((pAb - 0.52) / 0.48);
      if (pCratera < 0.25) {
        const mx = w * 0.92 - (w * 0.92 - cx) * (pQueda * pQueda);
        const my = -20 + (cy + 20) * (pQueda * pQueda);
        const grad = ctx.createLinearGradient(mx, my, mx + 90, my - 90);
        grad.addColorStop(0, pal.acc); grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad; ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(mx + 90, my - 90); ctx.stroke();
        ctx.fillStyle = pal.fg;
        ctx.beginPath(); ctx.arc(mx, my, 11, 0, Math.PI * 2); ctx.fill();
      }
      if (pCratera > 0) {
        const eC = easeOutQuint(pCratera);
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 5 * (1 - pCratera); ctx.globalAlpha = 1 - pCratera;
        ctx.beginPath(); ctx.ellipse(cx, cy, minDim * 0.58 * eC, minDim * 0.26 * eC, 0, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI * 2) / 12, d = eC * minDim * 0.46;
          ctx.fillStyle = corExtra(pal, i);
          ctx.fillRect(cx + Math.cos(a) * d - 3, cy + Math.sin(a) * d * 0.6 - 3, 6 * (1 - pCratera), 6 * (1 - pCratera));
        }
      }
      break;
    }

    case 'raioTrovao': {
      const pRaio = clamp(pAb / 0.45), pFlash = clamp((pAb - 0.4) / 0.6);
      if (pFlash < 0.4) {
        ctx.fillStyle = pal.acc; ctx.globalAlpha = (1 - pFlash / 0.4) * 0.22;
        ctx.fillRect(0, 0, w, h);
      }
      ctx.globalAlpha = 1 - pFlash;
      ctx.strokeStyle = pal.acc; ctx.lineWidth = 6 * (1 - pFlash * 0.5);
      ctx.beginPath();
      const segs = 7;
      ctx.moveTo(cx, 0);
      for (let i = 1; i <= segs; i++) {
        if (i / segs > pRaio) break;
        const zig = (i % 2 === 0 ? -1 : 1) * (24 - i * 2);
        ctx.lineTo(cx + (i === segs ? 0 : zig), (h * i) / segs);
      }
      ctx.stroke();
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 2; ctx.stroke();
      break;
    }

    case 'portalDr': {
      const eP = easeOutBack(clamp(pAb / 0.65)), r = minDim * 0.36 * eP;
      ctx.globalAlpha = fadeFim;
      ctx.strokeStyle = pal.acc; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(4, r), 0, Math.PI * 2); ctx.stroke();
      // Faíscas tangentes girando em alta velocidade
      for (let i = 0; i < 18; i++) {
        const ang = (i * Math.PI * 2) / 18 + pAb * 7;
        const px = cx + Math.cos(ang) * r, py = cy + Math.sin(ang) * r;
        const tx = -Math.sin(ang) * 16, ty = Math.cos(ang) * 16;
        ctx.strokeStyle = corExtra(pal, i);
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + tx, py + ty); ctx.stroke();
      }
      break;
    }

    case 'shurikenGira': {
      const pVoo = easeOutQuint(clamp(pAb / 0.58)), pBrilho = clamp((pAb - 0.55) / 0.45);
      const sx = -40 + (cx + 40) * pVoo;
      ctx.save();
      ctx.translate(sx, cy);
      ctx.rotate(pAb * Math.PI * 6);
      ctx.globalAlpha = 1 - pBrilho;
      ctx.fillStyle = pal.fg;
      caminhoEstrela(ctx, 0, 0, 4, minDim * 0.17 * (1 + pBrilho * 0.5), minDim * 0.055);
      ctx.fill();
      ctx.fillStyle = pal.bg;
      ctx.beginPath(); ctx.arc(0, 0, minDim * 0.032, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      if (pBrilho > 0) {
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 3 * (1 - pBrilho); ctx.globalAlpha = 1 - pBrilho;
        const tam = minDim * 0.45 * easeOutExpo(pBrilho);
        ctx.beginPath(); ctx.moveTo(cx - tam, cy); ctx.lineTo(cx + tam, cy); ctx.moveTo(cx, cy - tam); ctx.lineTo(cx, cy + tam); ctx.stroke();
      }
      break;
    }

    case 'socoImpacto': {
      const eS = easeOutExpo(clamp(pAb / 0.6));
      ctx.globalAlpha = fadeFim;
      ctx.fillStyle = pal.acc;
      caminhoEstrela(ctx, cx, cy, 12, minDim * 0.48 * eS, minDim * 0.22 * eS, pAb * 0.4);
      ctx.fill();
      ctx.fillStyle = pal.bg;
      caminhoEstrela(ctx, cx, cy, 12, minDim * 0.34 * eS, minDim * 0.14 * eS, pAb * 0.4);
      ctx.fill();
      break;
    }

    case 'fogueteDecola': {
      const eF = easeInOutCubic(clamp(pAb / 0.72));
      const ry = h + 40 - (h + 110) * eF;
      const sc = minDim / 240;
      // Nuvens de fumaça na base
      ctx.fillStyle = pal.ghost; ctx.globalAlpha = fadeFim;
      for (let i = 0; i < 6; i++) {
        const dx = (i - 2.5) * 32 * eF, r = 16 + eF * 28;
        ctx.beginPath(); ctx.arc(cx + dx, h - 10 - (i % 2) * 14, r, 0, Math.PI * 2); ctx.fill();
      }
      // Foguete vetorial
      ctx.save(); ctx.translate(cx, ry); ctx.scale(sc, sc);
      ctx.fillStyle = pal.acc;
      ctx.beginPath(); ctx.moveTo(-10, 20); ctx.lineTo(0, 44 + Math.sin(pAb * 40) * 8); ctx.lineTo(10, 20); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.fg;
      ctx.beginPath(); ctx.moveTo(0, -32); ctx.quadraticCurveTo(18, -8, 14, 22); ctx.lineTo(-14, 22); ctx.quadraticCurveTo(-18, -8, 0, -32); ctx.closePath(); ctx.fill();
      ctx.fillStyle = pal.acc;
      ctx.beginPath(); ctx.arc(0, -4, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      break;
    }

    case 'bombaRelogio': {
      const pDrop = clamp(pAb / 0.58), pBoom = clamp((pAb - 0.56) / 0.44);
      if (pBoom <= 0) {
        const y = -30 + (cy + 30) * easeOutBounce(pDrop);
        const incha = 1 + Math.sin(pDrop * Math.PI * 4) * 0.12;
        const r = minDim * 0.12 * incha;
        ctx.fillStyle = pal.fg;
        ctx.beginPath(); ctx.arc(cx, y, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx + r * 0.4, y - r * 0.8); ctx.quadraticCurveTo(cx + r, y - r * 1.4, cx + r * 1.3, y - r); ctx.stroke();
        ctx.fillStyle = pal.extras[0] || pal.acc;
        caminhoEstrela(ctx, cx + r * 1.3, y - r, 5, 9, 4, pAb * 12); ctx.fill();
      } else {
        const eB = easeOutExpo(pBoom);
        ctx.globalAlpha = 1 - pBoom;
        ctx.fillStyle = pal.acc;
        caminhoEstrela(ctx, cx, cy, 9, minDim * 0.55 * eB, minDim * 0.25 * eB); ctx.fill();
      }
      break;
    }

    case 'flechaAlvo': {
      const pVoo = easeOutExpo(clamp(pAb / 0.58)), pImp = clamp((pAb - 0.56) / 0.44);
      ctx.globalAlpha = fadeFim;
      // Alvo concêntrico no centro
      const rAlvo = minDim * 0.22 * (1 + pImp * 0.35);
      [1, 0.65, 0.3].forEach((f, idx) => {
        ctx.strokeStyle = idx % 2 === 0 ? pal.acc : pal.fg; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, rAlvo * f, 0, Math.PI * 2); ctx.stroke();
      });
      // Flecha entrando da esquerda até o centro
      const fx = -60 + (cx + 60) * pVoo;
      const vib = pImp > 0 ? Math.sin(pImp * 35) * (1 - pImp) * 6 : 0;
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(fx - 54, cy + vib); ctx.lineTo(fx, cy); ctx.stroke();
      ctx.fillStyle = pal.acc;
      ctx.beginPath(); ctx.moveTo(fx + 6, cy); ctx.lineTo(fx - 8, cy - 7); ctx.lineTo(fx - 8, cy + 7); ctx.closePath(); ctx.fill();
      break;
    }

    // ================= CANDY, POP & ACAPELLA v4 (10) =================
    case 'balaDoce': {
      const pEnt = easeSpring(clamp(pAb / 0.55)), pAbre = clamp((pAb - 0.52) / 0.48);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate((1 - pEnt) * -1.2); ctx.globalAlpha = 1 - pAbre;
      const r = minDim * 0.14 * pEnt;
      // Pontas da embalagem abrindo
      const dEmb = r * 1.1 + pAbre * 55;
      ctx.fillStyle = pal.extras[1] || pal.fg;
      ctx.beginPath(); ctx.moveTo(-dEmb, 0); ctx.lineTo(-dEmb - 22, -16); ctx.lineTo(-dEmb - 22, 16); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(dEmb, 0); ctx.lineTo(dEmb + 22, -16); ctx.lineTo(dEmb + 22, 16); ctx.closePath(); ctx.fill();
      // Corpo da bala
      ctx.fillStyle = pal.acc;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(2, r * (1 + pAbre * 0.4)), 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.bg; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, Math.max(1, r * 0.55), 0, Math.PI * 1.3); ctx.stroke();
      ctx.restore();
      break;
    }

    case 'coracaoPulsa': {
      const bat = 1 + Math.sin(pAb * Math.PI * 4) * 0.18 * (1 - pAb);
      const pEst = clamp((pAb - 0.6) / 0.4);
      if (pEst < 0.5) {
        ctx.fillStyle = pal.acc; ctx.globalAlpha = 1 - pEst * 2;
        caminhoCoracao(ctx, cx, cy, minDim * 0.28 * easeOutBack(clamp(pAb / 0.45)) * bat); ctx.fill();
      }
      if (pEst > 0) {
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI * 2) / 8, d = easeOutQuint(pEst) * minDim * 0.42;
          ctx.fillStyle = corExtra(pal, i); ctx.globalAlpha = 1 - pEst;
          caminhoCoracao(ctx, cx + Math.cos(a) * d, cy + Math.sin(a) * d, 14 * (1 - pEst * 0.4)); ctx.fill();
        }
      }
      break;
    }

    case 'estrelaCadente': {
      const eE = easeOutCubic(clamp(pAb / 0.65)), pNova = clamp((pAb - 0.6) / 0.4);
      const sx = w * 0.1 + (cx - w * 0.1) * eE;
      const sy = h * 0.25 + Math.sin(eE * Math.PI) * -40 + (cy - h * 0.25) * eE;
      ctx.globalAlpha = 1 - pNova;
      // Cauda arco-íris
      CORES_ARCO_IRIS.slice(0, 4).forEach((cor, idx) => {
        ctx.strokeStyle = cor; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(sx - 60, sy - 14 + idx * 5);
        ctx.quadraticCurveTo(sx - 25, sy - 20 + idx * 5, sx, sy + idx * 3 - 5);
        ctx.stroke();
      });
      ctx.fillStyle = pal.acc;
      caminhoEstrela(ctx, sx, sy, 5, minDim * 0.12 * (1 + pNova * 1.4), minDim * 0.05 * (1 + pNova * 1.4), pAb * 5);
      ctx.fill();
      break;
    }

    case 'chicleteEstoura': {
      const pEnche = clamp(pAb / 0.62), pPop = clamp((pAb - 0.6) / 0.4);
      if (pPop <= 0) {
        const r = minDim * 0.34 * easeOutBack(pEnche);
        ctx.fillStyle = pal.acc; ctx.globalAlpha = 0.9;
        ctx.beginPath(); ctx.arc(cx, cy, Math.max(4, r), 0, Math.PI * 2); ctx.fill();
        // Brilho especular glossy
        ctx.fillStyle = '#ffffff'; ctx.globalAlpha = 0.55;
        ctx.beginPath(); ctx.ellipse(cx - r * 0.32, cy - r * 0.32, r * 0.22, r * 0.12, -0.6, 0, Math.PI * 2); ctx.fill();
      } else {
        const eP = easeOutQuint(pPop);
        ctx.strokeStyle = pal.acc; ctx.lineWidth = 5 * (1 - pPop); ctx.globalAlpha = 1 - pPop;
        ctx.beginPath(); ctx.arc(cx, cy, minDim * (0.34 + 0.25 * eP), 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI * 2) / 10, d = minDim * (0.28 + 0.28 * eP);
          ctx.fillStyle = pal.acc;
          ctx.beginPath(); ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 7 * (1 - pPop), 0, Math.PI * 2); ctx.fill();
        }
      }
      break;
    }

    case 'arcoIris': {
      const angFim = Math.PI + Math.PI * easeInOutCubic(clamp(pAb / 0.72));
      const angIni = Math.PI + Math.PI * easeInOutCubic(clamp((pAb - 0.35) / 0.65));
      CORES_ARCO_IRIS.forEach((cor, i) => {
        ctx.strokeStyle = cor; ctx.lineWidth = Math.max(6, minDim * 0.045);
        ctx.beginPath();
        ctx.arc(cx, h * 0.82, minDim * (0.28 + i * 0.06), angIni, angFim);
        ctx.stroke();
      });
      break;
    }

    case 'confeteCanhao': {
      const eC = easeOutQuint(pAb);
      ctx.globalAlpha = fadeFim;
      for (let i = 0; i < 20; i++) {
        const esq = i % 2 === 0;
        const ox = esq ? 10 : w - 10, oy = h - 10;
        const ang = esq ? (-0.25 - (i * 0.06)) : (-Math.PI + 0.25 + (i * 0.06));
        const dist = eC * minDim * (0.55 + (i % 4) * 0.22);
        const px = ox + Math.cos(ang) * dist, py = oy + Math.sin(ang) * dist + pAb * pAb * 55;
        ctx.save(); ctx.translate(px, py); ctx.rotate(pAb * 8 + i);
        ctx.fillStyle = corExtra(pal, i);
        ctx.fillRect(-5, -3, 10, 6); ctx.restore();
      }
      break;
    }

    case 'nuvemChuva': {
      const eN = easeOutBack(clamp(pAb / 0.45)), yNuv = h * 0.24 - (1 - eN) * 60 - (1 - fadeFim) * 40;
      ctx.globalAlpha = fadeFim;
      // Gotinhas coloridas caindo
      for (let i = 0; i < 7; i++) {
        const gx = cx + (i - 3) * 24, gy = yNuv + 24 + ((pAb * 1.4 + i * 0.13) % 1) * (h * 0.55);
        ctx.fillStyle = corExtra(pal, i);
        retanguloArredondado(ctx, gx - 3, gy, 6, 14, 99); ctx.fill();
      }
      // Nuvem geométrica
      ctx.fillStyle = pal.fg;
      ctx.beginPath();
      ctx.arc(cx - 26, yNuv, 18, 0, Math.PI * 2);
      ctx.arc(cx, yNuv - 10, 24, 0, Math.PI * 2);
      ctx.arc(cx + 28, yNuv, 18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'pirulitoGira': {
      const eP = easeOutCubic(pAb);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(eP * Math.PI * 3); ctx.globalAlpha = fadeFim;
      ctx.strokeStyle = pal.acc; ctx.lineWidth = 5;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 5; a += 0.22) {
        const r = (a / (Math.PI * 5)) * minDim * 0.38 * eP;
        if (a === 0) ctx.moveTo(0, 0); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.stroke(); ctx.restore();
      break;
    }

    case 'sorrisoPisca': {
      const eS = easeSpring(clamp(pAb / 0.55)), r = minDim * 0.22 * eS;
      ctx.globalAlpha = fadeFim;
      ctx.fillStyle = pal.acc; ctx.beginPath(); ctx.arc(cx, cy, Math.max(4, r), 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.bg;
      // Olho esquerdo aberto, olho direito pisca no meio da animação
      ctx.beginPath(); ctx.arc(cx - r * 0.34, cy - r * 0.18, r * 0.12, 0, Math.PI * 2); ctx.fill();
      if (pAb > 0.38 && pAb < 0.72) {
        ctx.strokeStyle = pal.bg; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx + r * 0.2, cy - r * 0.18); ctx.lineTo(cx + r * 0.48, cy - r * 0.18); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(cx + r * 0.34, cy - r * 0.18, r * 0.12, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = pal.bg; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(cx, cy + r * 0.05, r * 0.46, 0.2, Math.PI - 0.2); ctx.stroke();
      break;
    }

    case 'discoVinil': {
      const eD = easeOutBack(clamp(pAb / 0.52)), r = minDim * 0.3 * eD;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(pAb * 9) * 1.4); ctx.globalAlpha = fadeFim;
      ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(0, 0, Math.max(4, r), 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, r * 0.58, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = pal.acc; ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.bg; ctx.beginPath(); ctx.arc(0, 0, r * 0.08, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      break;
    }

    // ================= TECH, CINEMA & CRIATIVOS v4 (10) =================
    case 'claqueteCinema': {
      const pClap = clamp((pAb - 0.22) / 0.35);
      const angBraco = -0.52 * (1 - easeOutBounce(pClap));
      const bw = minDim * 0.56, bh = minDim * 0.34;
      ctx.save(); ctx.translate(cx, cy); ctx.globalAlpha = fadeFim;
      // Corpo da claquete
      ctx.fillStyle = pal.fg; retanguloArredondado(ctx, -bw * 0.5, -bh * 0.32, bw, bh * 0.72, 6); ctx.fill();
      ctx.fillStyle = pal.bg; ctx.fillRect(-bw * 0.4, -bh * 0.05, bw * 0.8, 3);
      ctx.fillRect(-bw * 0.4, bh * 0.16, bw * 0.5, 3);
      // Braço listrado que bate
      ctx.save(); ctx.translate(-bw * 0.5, -bh * 0.34); ctx.rotate(angBraco);
      ctx.fillStyle = pal.acc; ctx.fillRect(0, -14, bw, 14);
      ctx.fillStyle = pal.bg;
      for (let i = 0; i < 4; i++) ctx.fillRect(14 + i * (bw / 4), -14, bw / 9, 14);
      ctx.restore(); ctx.restore();
      break;
    }

    case 'olhoAbre': {
      const aberturaOlho = easeOutQuint(clamp(pAb / 0.62));
      const rw = minDim * 0.42, rh = minDim * 0.24 * aberturaOlho;
      ctx.globalAlpha = fadeFim;
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx - rw, cy);
      ctx.quadraticCurveTo(cx, cy - rh * 1.8, cx + rw, cy);
      ctx.quadraticCurveTo(cx, cy + rh * 1.8, cx - rw, cy);
      ctx.closePath(); ctx.stroke();
      if (aberturaOlho > 0.12) {
        ctx.save(); ctx.clip();
        ctx.fillStyle = pal.acc; ctx.beginPath(); ctx.arc(cx, cy, minDim * 0.14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.bg; ctx.beginPath(); ctx.arc(cx, cy, minDim * 0.06, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      break;
    }

    case 'ampulheta': {
      const ang = easeInOutCubic(clamp(pAb / 0.65)) * Math.PI;
      const tam = minDim * 0.24;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.globalAlpha = fadeFim;
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-tam * 0.7, -tam); ctx.lineTo(tam * 0.7, -tam); ctx.lineTo(-tam * 0.7, tam); ctx.lineTo(tam * 0.7, tam); ctx.closePath(); ctx.stroke();
      ctx.fillStyle = pal.acc;
      ctx.beginPath(); ctx.moveTo(-tam * 0.42, tam * 0.85); ctx.lineTo(tam * 0.42, tam * 0.85); ctx.lineTo(0, tam * 0.15); ctx.closePath(); ctx.fill();
      ctx.restore();
      break;
    }

    case 'ondaAudio': {
      const barras = 15, largTotal = w * 0.64, passo = largTotal / barras;
      ctx.globalAlpha = fadeFim;
      for (let i = 0; i < barras; i++) {
        const distCentro = 1 - Math.abs(i - 7) / 7;
        const alt = (0.2 + 0.8 * Math.abs(Math.sin(pAb * 12 + i * 0.7))) * minDim * 0.44 * distCentro;
        ctx.fillStyle = i % 2 === 0 ? pal.acc : pal.fg;
        retanguloArredondado(ctx, cx - largTotal * 0.5 + i * passo + 2, cy - alt * 0.5, Math.max(4, passo - 6), Math.max(6, alt), 99);
        ctx.fill();
      }
      break;
    }

    case 'radarVarre': {
      const r = minDim * 0.34, ang = pAb * Math.PI * 2.4 - Math.PI * 0.5;
      ctx.globalAlpha = fadeFim;
      ctx.strokeStyle = pal.acc; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = pal.acc; ctx.globalAlpha = fadeFim * 0.25;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, ang - 0.65, ang); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = fadeFim;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r); ctx.stroke();
      break;
    }

    case 'prismaLuz': {
      const eL = easeOutExpo(clamp(pAb / 0.58)), r = minDim * 0.2;
      ctx.globalAlpha = fadeFim;
      // Feixe branco entrando pela esquerda
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(0, cy + 16); ctx.lineTo(cx - r * 0.3, cy); ctx.stroke();
      // Leque espectral saindo pela direita
      CORES_ARCO_IRIS.forEach((cor, i) => {
        ctx.strokeStyle = cor; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(cx + r * 0.25, cy);
        ctx.lineTo(cx + (w * 0.52) * eL, cy + (i - 2.5) * 26 * eL); ctx.stroke();
      });
      // Triângulo prisma
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * 0.95, cy + r * 0.75); ctx.lineTo(cx - r * 0.95, cy + r * 0.75); ctx.closePath(); ctx.stroke();
      break;
    }

    case 'pincelada': {
      const eP = easeOutQuint(clamp(pAb / 0.68));
      const larg = w * 0.82 * eP;
      ctx.globalAlpha = fadeFim;
      ctx.strokeStyle = pal.acc; ctx.lineWidth = minDim * 0.22; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.09, cy + 8);
      ctx.quadraticCurveTo(cx, cy - 16, w * 0.09 + larg, cy + 4);
      ctx.stroke();
      break;
    }

    case 'origamiDobra': {
      const eO = easeOutBack(clamp(pAb / 0.62)), r = minDim * 0.34 * eO;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(pAb * Math.PI); ctx.globalAlpha = fadeFim;
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI * 0.5);
        ctx.fillStyle = corExtra(pal, i);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(r * 0.85, -r * 0.3); ctx.lineTo(r * 0.35, r * 0.55); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      break;
    }

    case 'carregando100': {
      const pLoad = easeOutQuint(clamp(pAb / 0.72));
      const bw = w * 0.58, bh = 22;
      ctx.globalAlpha = fadeFim;
      ctx.strokeStyle = pal.fg; ctx.lineWidth = 2.5;
      retanguloArredondado(ctx, cx - bw * 0.5, cy - bh * 0.5, bw, bh, 99); ctx.stroke();
      ctx.fillStyle = pal.acc;
      retanguloArredondado(ctx, cx - bw * 0.5 + 3, cy - bh * 0.5 + 3, Math.max(8, (bw - 6) * pLoad), bh - 6, 99); ctx.fill();
      ctx.fillStyle = pal.fg; ctx.font = `800 12px ${FONTE_PADRAO}`; ctx.textAlign = 'center';
      ctx.fillText(`${Math.round(pLoad * 100)}%`, cx, cy - 22);
      break;
    }

    case 'fitaCassete': {
      const r = minDim * 0.13, dist = minDim * 0.24;
      ctx.globalAlpha = fadeFim;
      ctx.strokeStyle = pal.acc; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - dist, cy + r); ctx.lineTo(cx + dist, cy + r); ctx.stroke();
      [-dist, dist].forEach((dx) => {
        ctx.save(); ctx.translate(cx + dx, cy); ctx.rotate(pAb * Math.PI * 4);
        ctx.strokeStyle = pal.fg; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI * 2) / 3;
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
        }
        ctx.restore();
      });
      break;
    }
  }

  ctx.restore();
}

function desenharTextoLinha(
  ctx: CanvasRenderingContext2D,
  texto: string,
  x: number,
  y: number,
  corPadrao: string,
  corDestaque: string,
  contorno?: boolean,
  sombra?: boolean
) {
  const segs = analisarSegmentos(texto);
  const primeiroSeg = segs[0];
  if (segs.length === 1 && primeiroSeg && !primeiroSeg.destaque) {
    const t = primeiroSeg.texto;
    if (sombra) { ctx.save(); ctx.fillStyle = corDestaque; ctx.globalAlpha *= 0.36; ctx.fillText(t, x + 4, y + 4); ctx.restore(); }
    if (contorno) { ctx.strokeStyle = corPadrao; ctx.lineWidth = 2; ctx.strokeText(t, x, y); }
    else { ctx.fillStyle = corPadrao; ctx.fillText(t, x, y); }
    return;
  }
  const larguraTotal = segs.reduce((acc, s) => acc + ctx.measureText(s.texto).width, 0);
  let cursorX = x;
  if (ctx.textAlign === 'center') cursorX = x - larguraTotal * 0.5;
  else if (ctx.textAlign === 'right') cursorX = x - larguraTotal;
  ctx.save(); ctx.textAlign = 'left';
  for (const s of segs) {
    const cor = s.destaque ? corDestaque : corPadrao;
    if (sombra) { ctx.save(); ctx.fillStyle = corDestaque; ctx.globalAlpha *= 0.34; ctx.fillText(s.texto, cursorX + 4, y + 4); ctx.restore(); }
    if (contorno && !s.destaque) { ctx.strokeStyle = cor; ctx.lineWidth = 2; ctx.strokeText(s.texto, cursorX, y); }
    else { ctx.fillStyle = cor; ctx.fillText(s.texto, cursorX, y); }
    cursorX += ctx.measureText(s.texto).width;
  }
  ctx.restore();
}

function desenharBlocoLinhas(
  ctx: CanvasRenderingContext2D,
  linhas: string[],
  cx: number,
  cy: number,
  size: number,
  corPrincipal: string,
  corDestaque: string,
  fonte: string,
  opcoes?: { alinhamento?: StompAlinhamento; contorno?: boolean; sombra?: boolean }
) {
  const alin = opcoes?.alinhamento ?? 'centro';
  ctx.font = `900 ${size}px ${fonte}`;
  ctx.textAlign = alin === 'esquerda' ? 'left' : alin === 'direita' ? 'right' : 'center';
  ctx.textBaseline = 'middle';
  const gap = size * 1.12;
  const startY = cy - ((linhas.length - 1) * gap) * 0.5;
  linhas.forEach((l, i) => {
    const temInline = l.includes('*');
    const ehDestaqueLinha = !temInline && linhas.length > 1 && i === linhas.length - 1;
    desenharTextoLinha(ctx, l, cx, startY + i * gap, ehDestaqueLinha ? corDestaque : corPrincipal, corDestaque, opcoes?.contorno && !ehDestaqueLinha, opcoes?.sombra);
  });
}

function gerarTextoEmbaralhado(texto: string, progresso: number, passoTempo: number): string {
  const limpo = textoLimpo(texto);
  const rev = Math.floor(limpo.length * clamp(progresso));
  let s = '';
  for (let i = 0; i < limpo.length; i++) {
    s += limpo[i] === ' ' || i < rev ? limpo[i] : ALFABETO_SCRAMBLE[Math.abs(Math.floor(passoTempo * 20 + i * 7)) % ALFABETO_SCRAMBLE.length];
  }
  return s;
}

function desenharMetadadosSlide(ctx: CanvasRenderingContext2D, w: number, h: number, slide: StompSlide, pal: Required<StompPaletaCustom>, opacidade: number, fonte: string) {
  const cx = w * 0.5;
  ctx.save(); ctx.globalAlpha = clamp(opacidade); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (slide.etiqueta && h >= 170) {
    const txt = slide.etiqueta.toUpperCase();
    ctx.font = `800 10px ${fonte}`;
    const tw = ctx.measureText(txt).width + 20, th = 22;
    ctx.fillStyle = slide.efeito === 'wipeDiag' ? pal.bg : pal.acc;
    retanguloArredondado(ctx, cx - tw * 0.5, 20, tw, th, 99); ctx.fill();
    ctx.fillStyle = slide.efeito === 'wipeDiag' ? pal.acc : pal.bg;
    ctx.fillText(txt, cx, 31.5);
  }
  if (slide.subtitulo && h >= 150) {
    ctx.fillStyle = slide.efeito === 'wipeDiag' ? pal.bg : pal.acc;
    ctx.font = `700 11px ${fonte}`;
    ctx.fillText(slide.subtitulo.toUpperCase(), cx, slide.subtituloPosicao === 'topo' ? 28 : h - 25);
  }
  ctx.restore();
}

function renderizarSlide(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  slide: StompSlide,
  tNorm: number,
  tempoGlobal: number,
  fonte: string,
  fatorPulsoBeat = 1
) {
  const pal = resolverPaleta(slide.tema);
  const linhas = normalizarLinhas(slide.texto, slide.quebraAutomatica !== false);
  const qtd = linhas.length || 1;
  const layout = resolverLayout(slide, qtd);

  const temAb = Boolean(slide.abertura && slide.abertura !== 'nenhuma');
  const durAb = temAb ? clamp(slide.duracaoAbertura ?? 0.34, 0.12, 0.65) : 0;
  const sobAb = clamp(slide.sobreposicaoAbertura ?? 0.66, 0, 1);
  const pAb = temAb ? clamp(tNorm / durAb) : 1;
  const inicioTexto = durAb * sobAb;
  const tTexto = temAb ? clamp((tNorm - inicioTexto) / Math.max(0.05, 1 - inicioTexto)) : tNorm;

  const velEnt = clamp(slide.velocidadeEntrada ?? 0.36, 0.14, 0.78);
  const pEnt = clamp(tTexto / velEnt);
  const eOut = aplicarCurva(pEnt, slide.curva);
  const eSpring = easeSpring(pEnt);
  const cx = w * 0.5, cy = h * 0.5, minDim = Math.min(w, h);
  const fatorMini = h < 180 ? 0.65 : 1;
  const maxPx = Math.round((slide.tamanhoMax ?? (qtd === 1 ? 54 : qtd === 2 ? 44 : 36)) * fatorMini);
  const alinhamento = slide.alinhamento ?? 'centro';
  const ancoraX = alinhamento === 'esquerda' ? w * 0.1 : alinhamento === 'direita' ? w * 0.9 : cx;
  const estiloTexto = { alinhamento, contorno: slide.contorno, sombra: slide.sombra };

  desenharFundo(ctx, w, h, pal, slide.fundo ?? 'solido', tempoGlobal);
  desenharForma(ctx, w, h, slide.forma ?? 'nenhuma', slide.corForma ?? pal.acc, slide.opacidadeForma ?? 0.24, eOut, tNorm, tempoGlobal * (slide.velocidadeForma ?? 1));

  if (temAb && slide.abertura) desenharAberturaPreTexto(ctx, w, h, slide.abertura, pal, pAb);
  if (temAb && tTexto <= 0.001) return;

  let alphaSaida = 1, dxGlobal = 0, dyGlobal = 0, escGlobal = fatorPulsoBeat, rotGlobal = 0;
  if (pEnt >= 0.85 && slide.continuo && slide.continuo !== 'nenhum') {
    const pesoIdle = clamp((pEnt - 0.85) / 0.15), fase = tempoGlobal * 2.8;
    if (slide.continuo === 'flutuar') dyGlobal += Math.sin(fase) * 5.5 * pesoIdle;
    if (slide.continuo === 'pulsar') escGlobal *= 1 + Math.sin(fase * 1.35) * 0.03 * pesoIdle;
    if (slide.continuo === 'inclinar') rotGlobal += Math.sin(fase * 0.9) * 0.028 * pesoIdle;
    if (slide.continuo === 'zoomLento') escGlobal *= 1 + Math.max(0, tTexto - velEnt) * 0.1;
  }

  const limSaida = clamp(slide.inicioSaida ?? 0.85, 0.6, 0.96);
  if (slide.saida && slide.saida !== 'corte' && tNorm > limSaida) {
    const pSai = easeInOutCubic(clamp((tNorm - limSaida) / (1 - limSaida)));
    if (slide.saida === 'fade') alphaSaida = 1 - pSai;
    if (slide.saida === 'zoomOut') { alphaSaida = 1 - pSai; escGlobal *= 1 + pSai * 0.34; }
    if (slide.saida === 'deslizarCima') { alphaSaida = 1 - pSai; dyGlobal -= pSai * h * 0.24; }
    if (slide.saida === 'encolher') { alphaSaida = 1 - pSai; escGlobal *= Math.max(0.05, 1 - pSai * 0.58); }
  }

  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.save(); ctx.globalAlpha = clamp(alphaSaida);
  if (dxGlobal !== 0 || dyGlobal !== 0 || escGlobal !== 1 || rotGlobal !== 0) {
    ctx.translate(cx + dxGlobal, cy + dyGlobal); ctx.rotate(rotGlobal); ctx.scale(escGlobal, escGlobal); ctx.translate(-cx, -cy);
  }

  // Layouts especiais
  if (layout === 'dividido-vertical' || layout === 'lado-a-lado') {
    const esq = linhas[0] ?? '', dir = linhas.slice(1).join(' ') || slide.subtitulo || '';
    const s = calcularFonte(w * 0.48, [esq, dir], Math.min(maxPx, 40));
    if (layout === 'dividido-vertical') { ctx.fillStyle = pal.acc; ctx.fillRect(cx + (1 - eOut) * w * 0.5, 0, w * 0.5, h); }
    ctx.font = `900 ${s}px ${fonte}`;
    desenharTextoLinha(ctx, esq, w * 0.25 - (1 - eOut) * w * 0.28, cy, pal.fg, pal.acc, slide.contorno, slide.sombra);
    desenharTextoLinha(ctx, dir, w * 0.75 + (1 - eOut) * w * 0.28, cy, layout === 'dividido-vertical' ? pal.bg : pal.acc, pal.fg, false, slide.sombra);
    ctx.restore(); return;
  }

  if (layout === 'dividido-horizontal') {
    const topo = linhas[0] ?? '', base = linhas.slice(1).join(' ') || slide.subtitulo || '';
    const s = calcularFonte(w, [topo, base], Math.min(maxPx, 44));
    ctx.fillStyle = pal.acc; ctx.fillRect(0, cy + (1 - eOut) * h * 0.5, w, h * 0.5);
    ctx.font = `900 ${s}px ${fonte}`;
    desenharTextoLinha(ctx, topo, cx - (1 - eOut) * w * 0.45, h * 0.26, pal.fg, pal.acc, slide.contorno, slide.sombra);
    desenharTextoLinha(ctx, base, cx + (1 - eOut) * w * 0.45, h * 0.74, pal.bg, pal.fg, false, slide.sombra);
    ctx.restore(); return;
  }

  if (layout === 'canto-editorial') {
    const s = calcularFonte(w * 0.84, linhas, Math.min(maxPx, 42));
    const margemX = w * 0.14, gap = s * 1.15, altB = (qtd - 1) * gap + s;
    ctx.fillStyle = pal.acc; ctx.fillRect(margemX - 14, cy - altB * 0.52, 5, altB * 1.04 * eOut);
    ctx.save(); ctx.translate(-(1 - eOut) * 28, 0);
    desenharBlocoLinhas(ctx, linhas, margemX, cy, s, pal.fg, pal.acc, fonte, { alinhamento: 'esquerda', contorno: slide.contorno, sombra: slide.sombra });
    ctx.restore(); ctx.restore();
    desenharMetadadosSlide(ctx, w, h, slide, pal, eOut * clamp(alphaSaida), fonte); return;
  }

  if (layout === 'destaque-numero') {
    const numero = linhas[0] ?? '', legenda = linhas.slice(1).join(' ') || slide.subtitulo || '';
    const sNum = calcularFonte(w * 0.86, [numero], Math.round(Math.max(maxPx + 22, 74) * fatorMini));
    const sLeg = calcularFonte(w * 0.82, [legenda || 'KPI'], Math.round(22 * fatorMini));
    ctx.save(); ctx.translate(cx, cy - (legenda ? sLeg * 0.7 : 0));
    const escNum = 0.58 + 0.42 * eSpring; ctx.scale(escNum, escNum);
    ctx.font = `900 ${sNum}px ${fonte}`;
    desenharTextoLinha(ctx, numero, 0, 0, pal.acc, pal.fg, slide.contorno, slide.sombra);
    ctx.restore();
    if (legenda) {
      ctx.font = `800 ${sLeg}px ${fonte}`; ctx.globalAlpha *= eOut;
      desenharTextoLinha(ctx, legenda, cx, cy + sNum * 0.52 + (1 - eOut) * 14, pal.fg, pal.acc);
    }
    ctx.restore(); desenharMetadadosSlide(ctx, w, h, slide, pal, eOut * clamp(alphaSaida), fonte); return;
  }

  const size = calcularFonte(w, linhas, maxPx);

  switch (slide.efeito) {
    // v1 (14) + v2 (16) + v3 (6)
    case 'slam': {
      const esc = 1.95 - 0.95 * easeOutExpo(pEnt);
      const shake = tTexto < 0.25 ? Math.sin(tTexto * 70) * Math.exp(-tTexto * 14) * 5 : 0;
      ctx.strokeStyle = pal.acc; ctx.globalAlpha *= Math.max(0, 0.45 * (1 - tTexto)); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, cy, easeOutQuint(pEnt) * Math.min(w, h) * 0.5, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = clamp(alphaSaida);
      ctx.translate(ancoraX + shake, cy - shake * 0.5); ctx.scale(esc, esc);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, estiloTexto); break;
    }
    case 'slideEsq': {
      const dx = -(1 - eOut) * w * 0.72, skew = -(1 - eOut) * 0.28;
      if (pEnt < 0.85) { ctx.save(); ctx.globalAlpha *= (1 - pEnt) * 0.28; ctx.translate(ancoraX + dx - 22 * (1 - pEnt), cy); ctx.transform(1, 0, skew, 1, 0, 0); desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.acc, pal.acc, fonte, estiloTexto); ctx.restore(); }
      ctx.translate(ancoraX + dx, cy); ctx.transform(1, 0, skew, 1, 0, 0);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, estiloTexto); break;
    }
    case 'slideDir': {
      const dx = (1 - eOut) * w * 0.72, skew = (1 - eOut) * 0.28;
      if (pEnt < 0.85) { ctx.save(); ctx.globalAlpha *= (1 - pEnt) * 0.28; ctx.translate(ancoraX + dx + 22 * (1 - pEnt), cy); ctx.transform(1, 0, skew, 1, 0, 0); desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.acc, pal.acc, fonte, estiloTexto); ctx.restore(); }
      ctx.translate(ancoraX + dx, cy); ctx.transform(1, 0, skew, 1, 0, 0);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, estiloTexto); break;
    }
    case 'cortina': {
      const gap = size * 1.16, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linha, i) => {
        const y = startY + i * gap, pL = aplicarCurva(clamp((tTexto - i * 0.07) / velEnt), slide.curva);
        ctx.save(); ctx.beginPath(); ctx.rect(0, y - size * 0.64, w, size * 1.28); ctx.clip();
        ctx.textAlign = alinhamento === 'esquerda' ? 'left' : alinhamento === 'direita' ? 'right' : 'center';
        desenharTextoLinha(ctx, linha, ancoraX, y + (1 - pL) * size * 1.15, !linha.includes('*') && qtd > 1 && i === qtd - 1 ? pal.acc : pal.fg, pal.acc, slide.contorno && i < qtd - 1, slide.sombra);
        ctx.restore();
      });
      ctx.fillStyle = pal.acc; ctx.fillRect(cx - w * 0.26 * eOut, startY + (qtd - 1) * gap + size * 0.65, w * 0.52 * eOut, 3); break;
    }
    case 'giro90': { ctx.translate(cx, cy); ctx.rotate((1 - eSpring) * (-Math.PI * 0.5)); ctx.scale(0.72 + 0.28 * eSpring, 0.72 + 0.28 * eSpring); desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break; }
    case 'flash': { const esc = 1.12 - easeOutQuint(tTexto) * 0.12; ctx.translate(cx, cy); ctx.scale(esc, esc); desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break; }
    case 'wipeDiag': {
      const prog = easeInOutCubic(clamp(tTexto / (velEnt * 1.15)));
      ctx.fillStyle = pal.acc; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w * (prog * 1.45), 0); ctx.lineTo(w * (prog * 1.45 - 0.35), h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
      desenharBlocoLinhas(ctx, linhas, ancoraX, cy, size, pal.bg, pal.bg, fonte, estiloTexto); break;
    }
    case 'stack': {
      const gap = size * 1.16, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linha, i) => {
        const pSub = clamp((tTexto - i * 0.11) / 0.28); if (pSub <= 0) return;
        const eSub = easeSpring(pSub);
        ctx.save(); ctx.translate(ancoraX, startY + i * gap + (1 - eSub) * 24); ctx.scale(0.84 + eSub * 0.16, 0.84 + eSub * 0.16);
        ctx.textAlign = alinhamento === 'esquerda' ? 'left' : alinhamento === 'direita' ? 'right' : 'center';
        desenharTextoLinha(ctx, linha, 0, 0, !linha.includes('*') && i === qtd - 1 && qtd > 1 ? pal.acc : pal.fg, pal.acc, slide.contorno && i < qtd - 1, slide.sombra); ctx.restore();
      }); break;
    }
    case 'degrau': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linha, i) => {
        const pSub = easeOutQuint(clamp((tTexto - i * 0.1) / 0.32));
        const deslocX = qtd === 1 ? 0 : (i / (qtd - 1) - 0.5) * (w * 0.22);
        ctx.globalAlpha = clamp(alphaSaida) * clamp(pSub * 1.3);
        desenharTextoLinha(ctx, linha, cx + deslocX - (1 - pSub) * 42, startY + i * gap, i % 2 === 1 ? pal.acc : pal.fg, pal.acc, slide.contorno, slide.sombra);
      }); ctx.globalAlpha = clamp(alphaSaida); break;
    }
    case 'outlineZoom': {
      ctx.save(); ctx.translate(cx, cy); ctx.scale(1.08 + easeOutCubic(tTexto) * 0.54, 1.08 + easeOutCubic(tTexto) * 0.54);
      ctx.font = `900 ${size}px ${fonte}`; ctx.strokeStyle = pal.ghost; ctx.lineWidth = 2; ctx.strokeText(textoLimpo(linhas[0] ?? ''), 0, 0); ctx.restore();
      ctx.translate(cx, cy); ctx.scale(0.8 + eSpring * 0.2, 0.8 + eSpring * 0.2);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break;
    }
    case 'boxPop': {
      ctx.font = `900 ${size}px ${fonte}`;
      if (qtd >= 2) {
        ctx.font = `800 ${Math.round(size * 0.72)}px ${fonte}`; ctx.globalAlpha = clamp(alphaSaida) * eOut;
        desenharTextoLinha(ctx, linhas[0] ?? '', cx, cy - size * 0.85, pal.fg, pal.acc); ctx.globalAlpha = clamp(alphaSaida);
        const dest = textoLimpo(linhas.slice(1).join(' ')); ctx.font = `900 ${size}px ${fonte}`;
        const tw = ctx.measureText(dest).width + 34, th = size * 1.36;
        ctx.translate(cx, cy + size * 0.35); ctx.scale(eSpring, 0.85 + 0.15 * eOut);
        ctx.fillStyle = pal.acc; retanguloArredondado(ctx, -tw * 0.5, -th * 0.5, tw, th, 8); ctx.fill();
        ctx.fillStyle = pal.bg; ctx.fillText(dest, 0, 2);
      } else {
        const txt = textoLimpo(linhas[0] ?? ''); const tw = ctx.measureText(txt).width + 38, th = size * 1.4;
        ctx.translate(cx, cy); ctx.scale(eSpring, 0.85 + 0.15 * eOut);
        ctx.fillStyle = pal.acc; retanguloArredondado(ctx, -tw * 0.5, -th * 0.5, tw, th, 8); ctx.fill();
        ctx.fillStyle = pal.bg; ctx.fillText(txt, 0, 2);
      } break;
    }
    case 'shakeBeat': { const bump = 1 + Math.pow(Math.abs(Math.sin(tTexto * Math.PI * 2)), 2) * 0.1; ctx.translate(cx, cy); ctx.scale(bump, bump); desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break; }
    case 'elastico': {
      ctx.save(); ctx.strokeStyle = pal.acc; ctx.lineWidth = 2.5; ctx.globalAlpha *= Math.max(0, 0.4 * (1 - pEnt));
      ctx.beginPath(); ctx.arc(cx, cy, Math.min(w, h) * 0.42 * easeOutQuint(pEnt), 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      ctx.translate(cx, cy); ctx.scale(0.32 + 0.68 * eSpring, 0.32 + 0.68 * eSpring);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break;
    }
    case 'zoomExplosao': {
      const eExp = easeOutExpo(pEnt);
      if (pEnt < 0.95) {
        ctx.save(); ctx.strokeStyle = pal.acc; ctx.lineWidth = 2.4; ctx.globalAlpha *= (1 - pEnt) * 0.75;
        for (let i = 0; i < 16; i++) { const ang = (i * Math.PI * 2) / 16, r1 = 22 + eExp * 95, r2 = r1 + 34 * (1 - pEnt * 0.65); ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1); ctx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2); ctx.stroke(); }
        ctx.restore();
      }
      ctx.translate(cx, cy); ctx.scale(0.08 + 0.92 * eExp, 0.08 + 0.92 * eExp);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break;
    }
    case 'quedaLivre': {
      const gap = size * 1.15, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linha, i) => {
        const pL = clamp((tTexto - i * 0.08) / (velEnt * 1.35));
        desenharTextoLinha(ctx, linha, cx, -size + (startY + i * gap + size) * easeOutBounce(pL), !linha.includes('*') && qtd > 1 && i === qtd - 1 ? pal.acc : pal.fg, pal.acc, slide.contorno && i < qtd - 1, slide.sombra);
      }); break;
    }
    case 'estilingue': {
      const dx = -(1 - eOut) * w * 0.75;
      const est = pEnt < 0.62 ? 1 + (1 - pEnt / 0.62) * 0.5 : 1 - Math.sin(((pEnt - 0.62) / 0.38) * Math.PI) * 0.18;
      ctx.translate(cx + dx, cy); ctx.scale(est, 1 / Math.sqrt(Math.max(0.5, est)));
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break;
    }
    case 'batidaDupla': {
      const pico = Math.max(Math.exp(-Math.pow((tTexto - 0.16) / 0.09, 2)), Math.exp(-Math.pow((tTexto - 0.54) / 0.09, 2)));
      if (pico > 0.08) { ctx.save(); ctx.fillStyle = pal.acc; ctx.globalAlpha *= pico * 0.15; ctx.fillRect(0, 0, w, h); ctx.restore(); }
      ctx.translate(cx, cy); ctx.scale(1 + pico * 0.16, 1 + pico * 0.16);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break;
    }
    case 'maquina': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5, limpas = linhas.map(textoLimpo);
      const vis = Math.ceil(limpas.reduce((a, l) => a + l.length, 0) * easeOutCubic(clamp(tTexto / (velEnt * 1.55))));
      ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'center'; let usados = 0;
      limpas.forEach((linha, i) => {
        const qtdL = clamp(vis - usados, 0, linha.length); usados += linha.length;
        const trecho = linha.slice(0, qtdL), y = startY + i * gap;
        if (trecho) desenharTextoLinha(ctx, trecho, cx, y, qtd > 1 && i === qtd - 1 ? pal.acc : pal.fg, pal.acc, slide.contorno && i < qtd - 1, slide.sombra);
        if ((qtdL > 0 && qtdL < linha.length) || (i === qtd - 1 && qtdL === linha.length)) {
          ctx.save(); ctx.fillStyle = pal.acc; ctx.globalAlpha *= 0.5 + 0.5 * Math.sin(tempoGlobal * 10);
          ctx.fillRect(cx + ctx.measureText(trecho).width * 0.5 + 5, y - size * 0.44, Math.max(3, size * 0.1), size * 0.88); ctx.restore();
        }
      }); break;
    }
    case 'letrasOnda': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'left';
      linhas.forEach((linhaRaw, li) => {
        const linha = textoLimpo(linhaRaw), yBase = startY + li * gap; let xCur = cx - ctx.measureText(linha).width * 0.5;
        const cor = qtd > 1 && li === qtd - 1 ? pal.acc : pal.fg;
        for (let ci = 0; ci < linha.length; ci++) {
          const ch = linha[ci] ?? '', wCh = ctx.measureText(ch).width, pRaw = clamp((tTexto - (li * 3 + ci) * 0.018) / (velEnt * 0.9));
          const onda = pRaw > 0.7 ? Math.sin(tempoGlobal * 4.2 + ci * 0.55) * 3.8 * clamp((pRaw - 0.7) / 0.3) : 0;
          ctx.save(); ctx.globalAlpha = clamp(alphaSaida) * clamp(pRaw * 2.2);
          desenharTextoLinha(ctx, ch, xCur, yBase + (1 - easeSpring(pRaw)) * 28 + onda, cor, pal.acc, slide.contorno && li < qtd - 1, slide.sombra);
          ctx.restore(); xCur += wCh;
        }
      }); break;
    }
    case 'embaralhar': {
      const gap = size * 1.16, startY = cy - ((qtd - 1) * gap) * 0.5, pDec = easeOutCubic(clamp(tTexto / (velEnt * 1.6)));
      ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linha, i) => desenharTextoLinha(ctx, gerarTextoEmbaralhado(linha, pDec, tempoGlobal + i * 0.2), cx, startY + i * gap, qtd > 1 && i === qtd - 1 ? pal.acc : pal.fg, pal.acc, slide.contorno && i < qtd - 1, slide.sombra)); break;
    }
    case 'recorteCentro': {
      const largClip = w * 0.94 * eOut, altB = Math.max(size * 1.5, qtd * size * 1.25);
      ctx.save(); ctx.beginPath(); ctx.rect(cx - largClip * 0.5, cy - altB * 0.6, largClip, altB * 1.2); ctx.clip();
      desenharBlocoLinhas(ctx, linhas, cx, cy, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); ctx.restore();
      if (eOut > 0.02) { ctx.fillStyle = pal.acc; ctx.globalAlpha = clamp(alphaSaida) * (1 - eOut * 0.7); const hb = altB * 0.72; ctx.fillRect(cx - largClip * 0.5 - 2, cy - hb * 0.5, 3, hb); ctx.fillRect(cx + largClip * 0.5 - 1, cy - hb * 0.5, 3, hb); } break;
    }
    case 'marcaTexto': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linha, i) => {
        const y = startY + i * gap, pL = easeOutQuint(clamp((tTexto - i * 0.09) / (velEnt * 1.15)));
        const limpa = textoLimpo(linha), tw = ctx.measureText(limpa).width + 22, th = size * 1.08, destacar = qtd === 1 || i === qtd - 1;
        if (destacar) { ctx.fillStyle = pal.acc; retanguloArredondado(ctx, cx - tw * 0.5, y - th * 0.5, Math.max(4, tw * pL), th, 6); ctx.fill(); }
        ctx.fillStyle = destacar ? pal.bg : pal.fg; ctx.globalAlpha = clamp(alphaSaida) * clamp(pL * 1.5);
        ctx.fillText(limpa, cx, y + 1); ctx.globalAlpha = clamp(alphaSaida);
      }); break;
    }
    case 'vazadoPreenchido': {
      const gap = size * 1.15, startY = cy - ((qtd - 1) * gap) * 0.5, pEnch = easeInOutCubic(clamp(tTexto / (velEnt * 1.6)));
      ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linhaRaw, i) => {
        const linha = textoLimpo(linhaRaw), y = startY + i * gap, cor = qtd > 1 && i === qtd - 1 ? pal.acc : pal.fg;
        ctx.strokeStyle = cor; ctx.lineWidth = 2; ctx.strokeText(linha, cx, y);
        const altL = size * 1.15, altP = altL * pEnch;
        ctx.save(); ctx.beginPath(); ctx.rect(0, y + altL * 0.5 - altP, w, altP); ctx.clip(); ctx.fillStyle = cor; ctx.fillText(linha, cx, y); ctx.restore();
      }); break;
    }
    case 'espelho': {
      const desl = (1 - eOut) * 30;
      ctx.save(); ctx.translate(cx, cy + size * 0.55 + desl); ctx.scale(1, -0.68); ctx.globalAlpha = clamp(alphaSaida) * 0.2 * eOut;
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.acc, pal.fg, fonte, { alinhamento: 'centro' }); ctx.restore();
      ctx.save(); ctx.translate(cx, cy - desl * 0.5);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); ctx.restore(); break;
    }
    case 'giro3D': {
      const gap = size * 1.16, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linha, i) => {
        const cosF = Math.sin(easeSpring(clamp((tTexto - i * 0.09) / velEnt)) * Math.PI * 0.5);
        ctx.save(); ctx.translate(cx, startY + i * gap); ctx.scale(1, Math.max(0.02, cosF));
        desenharTextoLinha(ctx, linha, 0, 0, !linha.includes('*') && qtd > 1 && i === qtd - 1 ? pal.acc : pal.fg, pal.acc, slide.contorno && i < qtd - 1, slide.sombra); ctx.restore();
      }); break;
    }
    case 'perspectiva': { ctx.translate(cx, cy + (1 - eOut) * h * 0.42); ctx.transform(0.55 + 0.45 * eOut, 0, (1 - eOut) * -0.18, 0.25 + 0.75 * eOut, 0, 0); ctx.globalAlpha = clamp(alphaSaida) * clamp(pEnt * 1.6); desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break; }
    case 'glitch': {
      const int = pEnt < 1 ? Math.pow(1 - pEnt, 1.4) : (Math.sin(tempoGlobal * 14) > 0.94 ? 0.22 : 0);
      if (int > 0.02) {
        const jX = Math.sin(tempoGlobal * 90) * 13 * int, jY = Math.cos(tempoGlobal * 72) * 3.5 * int;
        ctx.save(); ctx.globalAlpha = clamp(alphaSaida) * 0.65;
        desenharBlocoLinhas(ctx, linhas, cx - jX, cy + jY, size, '#22d3ee', '#22d3ee', fonte, { alinhamento: 'centro' });
        desenharBlocoLinhas(ctx, linhas, cx + jX, cy - jY, size, '#f43f5e', '#f43f5e', fonte, { alinhamento: 'centro' }); ctx.restore();
      }
      desenharBlocoLinhas(ctx, linhas, cx, cy, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break;
    }
    case 'letreiro': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linha, i) => { const dir = i % 2 === 0 ? -1 : 1; desenharTextoLinha(ctx, linha, cx + dir * (1 - eOut) * w * 0.65 + dir * Math.max(0, tTexto - velEnt) * 24, startY + i * gap, !linha.includes('*') && qtd > 1 && i === qtd - 1 ? pal.acc : pal.fg, pal.acc, slide.contorno && i < qtd - 1, slide.sombra); }); break;
    }
    case 'candyPop': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'left';
      if (pEnt < 0.92) {
        const eConf = easeOutQuint(pEnt); ctx.save(); ctx.globalAlpha *= (1 - pEnt) * 0.9;
        for (let k = 0; k < 14; k++) { const ang = (k * Math.PI * 2) / 14 + 0.2, dist = (0.14 + 0.34 * eConf) * Math.min(w, h); ctx.fillStyle = corExtra(pal, k); ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * dist * 1.35, cy + Math.sin(ang) * dist * 0.8, 4.5 * (1 - pEnt * 0.5), 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }
      linhas.forEach((linhaRaw, li) => {
        const linha = textoLimpo(linhaRaw), yBase = startY + li * gap; let xCur = cx - ctx.measureText(linha).width * 0.5;
        const cor = qtd > 1 && li === qtd - 1 ? pal.acc : pal.fg;
        for (let ci = 0; ci < linha.length; ci++) {
          const ch = linha[ci] ?? '', wCh = ctx.measureText(ch).width, sCh = easeSpring(clamp((tTexto - (li * 4 + ci) * 0.018) / (velEnt * 0.85)));
          ctx.save(); ctx.translate(xCur + wCh * 0.5, yBase); ctx.rotate((1 - sCh) * (ci % 2 === 0 ? -0.35 : 0.35)); ctx.scale(Math.max(0.01, sCh), Math.max(0.01, sCh)); ctx.textAlign = 'center';
          desenharTextoLinha(ctx, ch, 0, 0, cor, pal.acc, slide.contorno && li < qtd - 1, slide.sombra); ctx.restore(); xCur += wCh;
        }
      }); break;
    }
    case 'whipPan': {
      const eWhip = easeOutExpo(pEnt), dx = (1 - eWhip) * w * 1.05, over = pEnt > 0.45 ? Math.sin(((pEnt - 0.45) / 0.55) * Math.PI) * -10 * (1 - pEnt) : 0;
      if (pEnt < 0.78) { for (let g = 3; g >= 1; g--) { ctx.save(); ctx.globalAlpha *= (1 - pEnt) * (0.14 * (4 - g)); ctx.translate(cx + dx + g * 24 * (1 - pEnt), cy); ctx.transform(1 + (1 - pEnt) * 0.16, 0, -0.22 * (1 - pEnt), 1, 0, 0); desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.acc, pal.fg, fonte, { alinhamento: 'centro' }); ctx.restore(); } }
      ctx.translate(cx + dx + over, cy); ctx.transform(1, 0, -(1 - eWhip) * 0.25, 1, 0, 0);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break;
    }
    case 'neonPulso': { ctx.save(); ctx.translate(cx, cy); ctx.scale(0.88 + 0.12 * eSpring, 0.88 + 0.12 * eSpring); ctx.shadowColor = pal.acc; ctx.shadowBlur = 18 * (0.65 + 0.35 * Math.sin(tempoGlobal * 5.2)) * eOut; desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); ctx.shadowBlur = 0; ctx.restore(); break; }
    case 'fatiado': {
      const altB = Math.max(size * 1.6, qtd * size * 1.3), altF = altB / 3, topoB = cy - altB * 0.5;
      for (let f = 0; f < 3; f++) { const pF = easeOutQuint(clamp((tTexto - f * 0.04) / velEnt)); ctx.save(); ctx.beginPath(); ctx.rect(0, topoB + f * altF, w, altF + 1); ctx.clip(); ctx.translate((f % 2 === 0 ? -1 : 1) * (1 - pF) * w * 0.45, 0); desenharBlocoLinhas(ctx, linhas, cx, cy, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); ctx.restore(); } break;
    }
    case 'borracha': {
      const pB = clamp(pEnt), yQ = (1 - easeOutQuint(clamp(pB / 0.42))) * -h * 0.55, osc = Math.exp(-5.5 * pB) * Math.sin(pB * Math.PI * 3.5);
      ctx.translate(cx, cy + yQ); ctx.scale(Math.max(0.4, 1 + osc * 0.38), Math.max(0.4, 1 - osc * 0.34));
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); break;
    }
    case 'carimbo': {
      const esc = 2.1 - 1.1 * easeOutExpo(pEnt); ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.055); ctx.scale(esc, esc); ctx.font = `900 ${size}px ${fonte}`;
      const maiorW = linhas.reduce((m, l) => Math.max(m, ctx.measureText(textoLimpo(l)).width), 40), boxW = maiorW + 34, boxH = qtd * size * 1.18 + 18;
      ctx.strokeStyle = pal.acc; ctx.lineWidth = 3.5; retanguloArredondado(ctx, -boxW * 0.5, -boxH * 0.5, boxW, boxH, 8); ctx.stroke();
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' }); ctx.restore(); break;
    }

    // ================= DIRECTOR'S CUT v4 (18 NOVOS EFEITOS) =================
    case 'acordeao': {
      ctx.translate(cx, cy);
      ctx.scale(Math.max(0.05, eSpring), 1 + (1 - eSpring) * 0.25);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' });
      break;
    }
    case 'domino': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'left';
      linhas.forEach((lRaw, li) => {
        const linha = textoLimpo(lRaw), y = startY + li * gap; let x = cx - ctx.measureText(linha).width * 0.5;
        const cor = qtd > 1 && li === qtd - 1 ? pal.acc : pal.fg;
        for (let ci = 0; ci < linha.length; ci++) {
          const ch = linha[ci] ?? '', wCh = ctx.measureText(ch).width;
          const pC = easeSpring(clamp((tTexto - ci * 0.025) / (velEnt * 0.9)));
          ctx.save(); ctx.translate(x + wCh * 0.5, y + size * 0.35);
          ctx.rotate((1 - pC) * -1.25);
          ctx.globalAlpha = clamp(alphaSaida) * clamp(pC * 2);
          ctx.textAlign = 'center';
          desenharTextoLinha(ctx, ch, 0, -size * 0.35, cor, pal.acc, slide.contorno, slide.sombra);
          ctx.restore(); x += wCh;
        }
      }); break;
    }
    case 'arcoIrisTexto': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'left';
      linhas.forEach((lRaw, li) => {
        const linha = textoLimpo(lRaw), y = startY + li * gap; let x = cx - ctx.measureText(linha).width * 0.5;
        for (let ci = 0; ci < linha.length; ci++) {
          const ch = linha[ci] ?? '', wCh = ctx.measureText(ch).width;
          const pC = easeSpring(clamp((tTexto - ci * 0.02) / velEnt));
          const cor = corExtra(pal, ci + li);
          ctx.save(); ctx.translate(x + wCh * 0.5, y + (1 - pC) * 26); ctx.scale(Math.max(0.05, pC), Math.max(0.05, pC));
          ctx.textAlign = 'center'; desenharTextoLinha(ctx, ch, 0, 0, cor, pal.fg, slide.contorno, slide.sombra); ctx.restore();
          x += wCh;
        }
      }); break;
    }
    case 'tridimensional': {
      const prof = Math.round(7 * eSpring);
      ctx.save(); ctx.translate(cx, cy + (1 - eSpring) * 18);
      for (let d = prof; d >= 1; d--) {
        ctx.globalAlpha = clamp(alphaSaida) * (0.28 + 0.5 * (1 - d / Math.max(1, prof)));
        desenharBlocoLinhas(ctx, linhas, d * 1.6, d * 1.6, size, pal.acc, pal.bg2, fonte, { alinhamento: 'centro' });
      }
      ctx.globalAlpha = clamp(alphaSaida);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' });
      ctx.restore(); break;
    }
    case 'ondasTexto': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`;
      linhas.forEach((linha, i) => {
        const dx = Math.sin(tempoGlobal * 5 + i * 1.4) * (10 * (1 - pEnt) + 3);
        const dy = Math.cos(tempoGlobal * 4 + i) * 4;
        desenharTextoLinha(ctx, linha, cx + dx, startY + i * gap + dy + (1 - eOut) * 24, !linha.includes('*') && qtd > 1 && i === qtd - 1 ? pal.acc : pal.fg, pal.acc, slide.contorno, slide.sombra);
      }); break;
    }
    case 'puloCorda': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'left';
      linhas.forEach((lRaw, li) => {
        const linha = textoLimpo(lRaw), y = startY + li * gap; let x = cx - ctx.measureText(linha).width * 0.5;
        const cor = qtd > 1 && li === qtd - 1 ? pal.acc : pal.fg;
        for (let ci = 0; ci < linha.length; ci++) {
          const ch = linha[ci] ?? '', wCh = ctx.measureText(ch).width;
          const fase = clamp((tTexto - ci * 0.025) / (velEnt * 1.1));
          const arco = Math.sin(fase * Math.PI) * -size * 0.68;
          ctx.save(); ctx.translate(x + wCh * 0.5, y + arco);
          const est = 1 + Math.sin(fase * Math.PI) * 0.16; ctx.scale(1 / est, est); ctx.textAlign = 'center';
          desenharTextoLinha(ctx, ch, 0, 0, cor, pal.acc, slide.contorno, slide.sombra); ctx.restore();
          x += wCh;
        }
      }); break;
    }
    case 'magnetico': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'left';
      linhas.forEach((lRaw, li) => {
        const linha = textoLimpo(lRaw), y = startY + li * gap; let x = cx - ctx.measureText(linha).width * 0.5;
        const cor = qtd > 1 && li === qtd - 1 ? pal.acc : pal.fg;
        for (let ci = 0; ci < linha.length; ci++) {
          const ch = linha[ci] ?? '', wCh = ctx.measureText(ch).width;
          const ang = (ci * 2.399 + li * 1.7);
          const dist = (1 - eSpring) * minDim * 0.72;
          ctx.save(); ctx.globalAlpha = clamp(alphaSaida) * clamp(pEnt * 2.2);
          ctx.translate(x + wCh * 0.5 + Math.cos(ang) * dist, y + Math.sin(ang) * dist);
          ctx.rotate((1 - eSpring) * Math.sin(ang) * 1.8); ctx.textAlign = 'center';
          desenharTextoLinha(ctx, ch, 0, 0, cor, pal.acc, slide.contorno, slide.sombra); ctx.restore();
          x += wCh;
        }
      }); break;
    }
    case 'cortinaLetras': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'left';
      linhas.forEach((lRaw, li) => {
        const linha = textoLimpo(lRaw), y = startY + li * gap; let x = cx - ctx.measureText(linha).width * 0.5;
        const cor = qtd > 1 && li === qtd - 1 ? pal.acc : pal.fg;
        for (let ci = 0; ci < linha.length; ci++) {
          const ch = linha[ci] ?? '', wCh = ctx.measureText(ch).width;
          const pC = easeOutQuint(clamp((tTexto - ci * 0.02) / velEnt));
          ctx.save(); ctx.beginPath(); ctx.rect(x - 2, y - size * 0.62, wCh + 4, size * 1.24); ctx.clip();
          desenharTextoLinha(ctx, ch, x, y + (1 - pC) * size * 1.15, cor, pal.acc, slide.contorno, slide.sombra);
          ctx.restore(); x += wCh;
        }
      }); break;
    }
    case 'roloCacaNiquel': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'left';
      linhas.forEach((lRaw, li) => {
        const linha = textoLimpo(lRaw), y = startY + li * gap; let x = cx - ctx.measureText(linha).width * 0.5;
        const cor = qtd > 1 && li === qtd - 1 ? pal.acc : pal.fg;
        for (let ci = 0; ci < linha.length; ci++) {
          const ch = linha[ci] ?? '', wCh = ctx.measureText(ch).width;
          const pC = clamp((tTexto - ci * 0.03) / (velEnt * 1.1));
          ctx.save(); ctx.beginPath(); ctx.rect(x - 2, y - size * 0.6, wCh + 4, size * 1.2); ctx.clip();
          if (pC < 1 && ch !== ' ') {
            const rol = Math.floor((1 - pC) * 14 + ci * 3);
            const chTmp = ALFABETO_SCRAMBLE[rol % ALFABETO_SCRAMBLE.length] ?? 'A';
            const dy = ((1 - pC) * 14 % 1 - 0.5) * size;
            desenharTextoLinha(ctx, chTmp, x, y + dy, pal.acc, pal.fg);
          } else {
            desenharTextoLinha(ctx, ch, x, y, cor, pal.acc, slide.contorno, slide.sombra);
          }
          ctx.restore(); x += wCh;
        }
      }); break;
    }
    case 'balancoPendulo': {
      const osc = Math.exp(-3.8 * tTexto) * Math.sin(tTexto * Math.PI * 4.5) * 0.24;
      ctx.translate(cx, 0); ctx.rotate(osc);
      desenharBlocoLinhas(ctx, linhas, 0, cy, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' });
      break;
    }
    case 'explosaoConfete': {
      const eC = easeOutQuint(pEnt);
      for (let i = 0; i < 24; i++) {
        const a = (i * Math.PI * 2) / 24 + 0.15, dist = eC * minDim * (0.28 + (i % 4) * 0.16);
        ctx.save(); ctx.globalAlpha = clamp(alphaSaida) * (1 - tTexto * 0.75);
        ctx.translate(cx + Math.cos(a) * dist * 1.3, cy + Math.sin(a) * dist + tTexto * tTexto * 45);
        ctx.rotate(tempoGlobal * 4 + i);
        ctx.fillStyle = corExtra(pal, i);
        if (i % 2 === 0) ctx.fillRect(-5, -3, 10, 6); else { ctx.beginPath(); ctx.arc(0, 0, 4, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      }
      ctx.translate(cx, cy); ctx.scale(0.5 + 0.5 * eSpring, 0.5 + 0.5 * eSpring);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' });
      break;
    }
    case 'sublinhadoVivo': {
      ctx.save(); ctx.translate(cx, cy + (1 - eOut) * 20);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' });
      ctx.font = `900 ${size}px ${fonte}`;
      const larg = Math.min(w * 0.82, ctx.measureText(textoLimpo(linhas[qtd - 1] ?? '')).width + 16);
      const yBar = ((qtd - 1) * size * 1.12) * 0.5 + size * 0.58;
      ctx.fillStyle = pal.acc;
      retanguloArredondado(ctx, -larg * 0.5, yBar, larg * eSpring, 6, 99); ctx.fill();
      ctx.restore(); break;
    }
    case 'ecoTriplo': {
      for (let k = 3; k >= 1; k--) {
        const d = (1 - eOut) * 34 * k;
        ctx.save(); ctx.globalAlpha = clamp(alphaSaida) * (0.16 * (4 - k));
        desenharBlocoLinhas(ctx, linhas, cx - d, cy - d * 0.3, size, corExtra(pal, k), pal.acc, fonte, { alinhamento: 'centro' });
        ctx.restore();
      }
      desenharBlocoLinhas(ctx, linhas, cx, cy, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' });
      break;
    }
    case 'zoomSoco': {
      const esc = 2.4 - 1.4 * easeOutExpo(pEnt);
      const rgb = (1 - pEnt) * 14;
      ctx.translate(cx, cy); ctx.scale(esc, esc);
      if (rgb > 0.8) {
        ctx.save(); ctx.globalAlpha = clamp(alphaSaida) * 0.55;
        desenharBlocoLinhas(ctx, linhas, -rgb, 0, size, '#22d3ee', '#22d3ee', fonte, { alinhamento: 'centro' });
        desenharBlocoLinhas(ctx, linhas, rgb, 0, size, '#ff2a85', '#ff2a85', fonte, { alinhamento: 'centro' });
        ctx.restore();
      }
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' });
      break;
    }
    case 'girarLetras': {
      const gap = size * 1.18, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`; ctx.textAlign = 'left';
      linhas.forEach((lRaw, li) => {
        const linha = textoLimpo(lRaw), y = startY + li * gap; let x = cx - ctx.measureText(linha).width * 0.5;
        const cor = qtd > 1 && li === qtd - 1 ? pal.acc : pal.fg;
        for (let ci = 0; ci < linha.length; ci++) {
          const ch = linha[ci] ?? '', wCh = ctx.measureText(ch).width;
          const pC = easeOutQuint(clamp((tTexto - ci * 0.02) / velEnt));
          ctx.save(); ctx.translate(x + wCh * 0.5, y); ctx.rotate((1 - pC) * Math.PI * 2); ctx.scale(Math.max(0.05, pC), Math.max(0.05, pC));
          ctx.textAlign = 'center'; desenharTextoLinha(ctx, ch, 0, 0, cor, pal.acc, slide.contorno, slide.sombra); ctx.restore();
          x += wCh;
        }
      }); break;
    }
    case 'bolhaTexto': {
      const gap = size * 1.48, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size * 0.85}px ${fonte}`;
      linhas.forEach((lRaw, i) => {
        const linha = textoLimpo(lRaw), pL = easeSpring(clamp((tTexto - i * 0.1) / velEnt));
        const tw = ctx.measureText(linha).width + 34, th = size * 1.24;
        ctx.save(); ctx.translate(cx, startY + i * gap); ctx.scale(Math.max(0.05, pL), Math.max(0.05, pL));
        ctx.fillStyle = i % 2 === 0 ? pal.acc : pal.fg;
        retanguloArredondado(ctx, -tw * 0.5, -th * 0.5, tw, th, 99); ctx.fill();
        ctx.fillStyle = pal.bg; ctx.fillText(linha, 0, 2); ctx.restore();
      }); break;
    }
    case 'desenhoContorno': {
      const gap = size * 1.15, startY = cy - ((qtd - 1) * gap) * 0.5; ctx.font = `900 ${size}px ${fonte}`;
      const pStroke = clamp(tTexto / (velEnt * 1.2)), pFill = clamp((tTexto - velEnt * 0.85) / 0.35);
      linhas.forEach((lRaw, i) => {
        const linha = textoLimpo(lRaw), y = startY + i * gap, cor = qtd > 1 && i === qtd - 1 ? pal.acc : pal.fg;
        ctx.save(); ctx.strokeStyle = cor; ctx.lineWidth = 2;
        ctx.setLineDash([pStroke * 180, 180]); ctx.strokeText(linha, cx, y); ctx.setLineDash([]);
        if (pFill > 0) { ctx.globalAlpha = clamp(alphaSaida) * pFill; ctx.fillStyle = cor; ctx.fillText(linha, cx, y); }
        ctx.restore();
      }); break;
    }
    case 'terremoto': {
      const vib = Math.exp(-tTexto * 5) * 9;
      const dx = Math.sin(tempoGlobal * 95) * vib, dy = Math.cos(tempoGlobal * 82) * vib;
      for (let r = 0; r < 2; r++) {
        const pR = (tTexto * 1.8 + r * 0.5) % 1;
        ctx.save(); ctx.strokeStyle = pal.acc; ctx.lineWidth = 2.5 * (1 - pR); ctx.globalAlpha = clamp(alphaSaida) * (1 - pR) * 0.5;
        ctx.beginPath(); ctx.arc(cx, cy, minDim * 0.55 * pR, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      ctx.translate(cx + dx, cy + dy);
      desenharBlocoLinhas(ctx, linhas, 0, 0, size, pal.fg, pal.acc, fonte, { ...estiloTexto, alinhamento: 'centro' });
      break;
    }
    default: {
      desenharBlocoLinhas(ctx, linhas, ancoraX, cy, size, pal.fg, pal.acc, fonte, estiloTexto);
    }
  }

  ctx.restore();
  desenharMetadadosSlide(ctx, w, h, slide, pal, eOut * clamp(alphaSaida), fonte);
}

/**
 * Recebe: contexto principal, canvas anterior, canvas novo, dimensões, tipo de transição (25 opções), cor e progresso 0..1.
 * Devolve: nada (compõe a transição real no canvas principal).
 * Por que é usada: executa transições cinematográficas e Candy AMV entre slides reais.
 */
function comporTransicao(
  ctx: CanvasRenderingContext2D,
  bufAnt: HTMLCanvasElement,
  bufNovo: HTMLCanvasElement,
  w: number,
  h: number,
  transicao: StompTransicao,
  corDestaque: string,
  p: number
) {
  const e = easeInOutCubic(clamp(p));
  ctx.save(); ctx.clearRect(0, 0, w, h);

  switch (transicao) {
    case 'empurrarEsq': ctx.drawImage(bufAnt, -w * e, 0, w, h); ctx.drawImage(bufNovo, w * (1 - e), 0, w, h); break;
    case 'empurrarDir': ctx.drawImage(bufAnt, w * e, 0, w, h); ctx.drawImage(bufNovo, -w * (1 - e), 0, w, h); break;
    case 'empurrarCima': ctx.drawImage(bufAnt, 0, -h * e, w, h); ctx.drawImage(bufNovo, 0, h * (1 - e), w, h); break;
    case 'empurrarBaixo': ctx.drawImage(bufAnt, 0, h * e, w, h); ctx.drawImage(bufNovo, 0, -h * (1 - e), w, h); break;
    case 'cortinaCor':
      if (e < 0.5) { ctx.drawImage(bufAnt, 0, 0, w, h); ctx.fillStyle = corDestaque; ctx.fillRect(0, 0, w * e * 2, h); }
      else { const k = (e - 0.5) * 2; ctx.drawImage(bufNovo, 0, 0, w, h); ctx.fillStyle = corDestaque; ctx.fillRect(w * k, 0, w * (1 - k), h); }
      break;
    case 'circuloExpande':
      ctx.drawImage(bufAnt, 0, 0, w, h);
      ctx.beginPath(); ctx.arc(w * 0.5, h * 0.5, Math.hypot(w * 0.5, h * 0.5) * 1.06 * easeOutQuint(p), 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(bufNovo, 0, 0, w, h); break;
    case 'diamanteExpande': {
      ctx.drawImage(bufAnt, 0, 0, w, h);
      const r = (w + h) * 0.72 * easeOutQuint(p);
      ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.5 - r); ctx.lineTo(w * 0.5 + r, h * 0.5); ctx.lineTo(w * 0.5, h * 0.5 + r); ctx.lineTo(w * 0.5 - r, h * 0.5); ctx.closePath(); ctx.clip();
      ctx.drawImage(bufNovo, 0, 0, w, h); break;
    }
    case 'estrelaExpande': {
      ctx.drawImage(bufAnt, 0, 0, w, h);
      const r = Math.hypot(w, h) * 1.15 * easeOutQuint(p);
      caminhoEstrela(ctx, w * 0.5, h * 0.5, 5, r, r * 0.45, -Math.PI / 2 + p * 0.8); ctx.clip();
      ctx.drawImage(bufNovo, 0, 0, w, h); break;
    }
    case 'coracaoExpande': {
      ctx.drawImage(bufAnt, 0, 0, w, h);
      const r = Math.hypot(w, h) * 1.5 * easeOutQuint(p);
      caminhoCoracao(ctx, w * 0.5, h * 0.58, r); ctx.clip();
      ctx.drawImage(bufNovo, 0, 0, w, h); break;
    }
    case 'xadreza': {
      ctx.drawImage(bufAnt, 0, 0, w, h);
      const cols = 4, rows = 3, cw = w / cols, ch = h / rows;
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const atr = (r + c) / (cols + rows);
          const k = clamp((p - atr * 0.45) / 0.55);
          if (k <= 0) continue;
          const ek = easeOutQuint(k);
          ctx.rect(c * cw + cw * (1 - ek) * 0.5, r * ch + ch * (1 - ek) * 0.5, cw * ek + 0.5, ch * ek + 0.5);
        }
      }
      ctx.clip(); ctx.drawImage(bufNovo, 0, 0, w, h); break;
    }
    case 'relogioVarre': {
      ctx.drawImage(bufAnt, 0, 0, w, h);
      ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.5);
      ctx.arc(w * 0.5, h * 0.5, Math.hypot(w, h), -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * e);
      ctx.closePath(); ctx.clip(); ctx.drawImage(bufNovo, 0, 0, w, h); break;
    }
    case 'portasAbrem': {
      ctx.drawImage(bufNovo, 0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w * 0.5, h); ctx.clip(); ctx.drawImage(bufAnt, -w * 0.5 * e, 0, w, h); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(w * 0.5, 0, w * 0.5, h); ctx.clip(); ctx.drawImage(bufAnt, w * 0.5 * e, 0, w, h); ctx.restore();
      break;
    }
    case 'cortinaDupla': {
      ctx.drawImage(bufNovo, 0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h * 0.5); ctx.clip(); ctx.drawImage(bufAnt, 0, -h * 0.5 * e, w, h); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(0, h * 0.5, w, h * 0.5); ctx.clip(); ctx.drawImage(bufAnt, 0, h * 0.5 * e, w, h); ctx.restore();
      break;
    }
    case 'ondaTransicao': {
      ctx.drawImage(bufAnt, 0, 0, w, h);
      ctx.beginPath(); ctx.moveTo(0, 0);
      const xBase = (w + 60) * e - 30;
      for (let y = 0; y <= h; y += 12) ctx.lineTo(xBase + Math.sin(y * 0.04 + p * 10) * 26, y);
      ctx.lineTo(0, h); ctx.closePath(); ctx.clip();
      ctx.drawImage(bufNovo, 0, 0, w, h); break;
    }
    case 'blocosQueda': {
      ctx.drawImage(bufAnt, 0, 0, w, h);
      const cols = 6, cw = w / cols;
      ctx.beginPath();
      for (let i = 0; i < cols; i++) {
        const k = easeOutQuint(clamp((p - i * 0.07) / 0.58));
        ctx.rect(i * cw, 0, cw + 0.5, h * k);
      }
      ctx.clip(); ctx.drawImage(bufNovo, 0, 0, w, h); break;
    }
    case 'zoomGiro': {
      ctx.save(); ctx.globalAlpha = 1 - e; ctx.translate(w * 0.5, h * 0.5); ctx.rotate(-e * 0.9); ctx.scale(1 - e * 0.5, 1 - e * 0.5);
      ctx.drawImage(bufAnt, -w * 0.5, -h * 0.5, w, h); ctx.restore();
      ctx.save(); ctx.globalAlpha = e; ctx.translate(w * 0.5, h * 0.5); ctx.rotate((1 - e) * 0.9); ctx.scale(0.5 + e * 0.5, 0.5 + e * 0.5);
      ctx.drawImage(bufNovo, -w * 0.5, -h * 0.5, w, h); ctx.restore(); break;
    }
    case 'flashBranco': {
      ctx.drawImage(p < 0.5 ? bufAnt : bufNovo, 0, 0, w, h);
      const br = 1 - Math.abs(p - 0.5) * 2;
      ctx.fillStyle = '#ffffff'; ctx.globalAlpha = clamp(br * 0.92); ctx.fillRect(0, 0, w, h); break;
    }
    case 'glitchCorte': {
      ctx.drawImage(p < 0.5 ? bufAnt : bufNovo, 0, 0, w, h);
      const fatias = 8, fh = h / fatias;
      for (let i = 0; i < fatias; i++) {
        const dx = Math.sin(p * 30 + i * 2.1) * 45 * Math.sin(p * Math.PI);
        ctx.save(); ctx.beginPath(); ctx.rect(0, i * fh, w, fh); ctx.clip();
        ctx.drawImage(i % 2 === 0 ? bufNovo : bufAnt, dx, 0, w, h); ctx.restore();
      }
      break;
    }
    case 'tintaEscorre': {
      ctx.drawImage(bufAnt, 0, 0, w, h);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0);
      const dedos = 7;
      for (let i = dedos; i >= 0; i--) {
        const x = (w * i) / dedos;
        const atraso = ((i * 37) % 10) * 0.03;
        const y = h * 1.18 * easeInOutCubic(clamp((p - atraso) / (1 - atraso)));
        ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.clip(); ctx.drawImage(bufNovo, 0, 0, w, h); break;
    }
    case 'zoomAtravessa': {
      ctx.save(); ctx.globalAlpha = 1 - e; ctx.translate(w * 0.5, h * 0.5); ctx.scale(1 + e * 0.85, 1 + e * 0.85);
      ctx.drawImage(bufAnt, -w * 0.5, -h * 0.5, w, h); ctx.restore();
      ctx.save(); ctx.globalAlpha = e; const en = 0.65 + 0.35 * easeOutQuint(p); ctx.translate(w * 0.5, h * 0.5); ctx.scale(en, en);
      ctx.drawImage(bufNovo, -w * 0.5, -h * 0.5, w, h); ctx.restore(); break;
    }
    case 'persiana': {
      ctx.drawImage(bufAnt, 0, 0, w, h); const altT = h / 6; ctx.beginPath();
      for (let i = 0; i < 6; i++) ctx.rect(0, i * altT, w, altT * e + 0.5);
      ctx.clip(); ctx.drawImage(bufNovo, 0, 0, w, h); break;
    }
    case 'cruzFade': ctx.drawImage(bufAnt, 0, 0, w, h); ctx.globalAlpha = e; ctx.drawImage(bufNovo, 0, 0, w, h); break;
    case 'giroPan': {
      ctx.save(); ctx.globalAlpha = 1 - e; ctx.translate(w * 0.5, h * 0.5); ctx.rotate(-0.32 * e); ctx.translate(-w * e * 0.6, 0);
      ctx.drawImage(bufAnt, -w * 0.5, -h * 0.5, w, h); ctx.restore();
      ctx.save(); ctx.globalAlpha = e; ctx.translate(w * 0.5, h * 0.5); ctx.rotate(0.32 * (1 - e)); ctx.translate(w * (1 - e) * 0.6, 0);
      ctx.drawImage(bufNovo, -w * 0.5, -h * 0.5, w, h); ctx.restore(); break;
    }
    case 'estilhaco':
      ctx.drawImage(bufNovo, 0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(w, 0); ctx.lineTo(0, h); ctx.closePath(); ctx.clip(); ctx.drawImage(bufAnt, -w * 0.6 * e, -h * 0.6 * e, w, h); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.moveTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.clip(); ctx.drawImage(bufAnt, w * 0.6 * e, h * 0.6 * e, w, h); ctx.restore(); break;
    default: ctx.drawImage(bufNovo, 0, 0, w, h);
  }
  ctx.restore();
}

export function criarMotorStomp(canvas: HTMLCanvasElement, configInicial: StompConfig): InstanciaStomp {
  let config = configInicial;
  let ctx = canvas.getContext('2d');
  let largura = 480, altura = 320, dprAtual = 1;
  let tempoAcumulado = 0, ultimoMs = performance.now(), frameId: number | null = null;
  let pausado = false, finalizado = false, visivelNaTela = true, abaAtiva = !document.hidden;
  let ultimoSlideIdx = -1, ultimoProgressoSlide = 0, ultimoProgressoTotal = 0;
  let bufAnt: HTMLCanvasElement | null = null, ctxAnt: CanvasRenderingContext2D | null = null;
  let bufNovo: HTMLCanvasElement | null = null, ctxNovo: CanvasRenderingContext2D | null = null;

  const reduzMovimento = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function garantirBuffers() {
    if (!bufAnt) {
      bufAnt = document.createElement('canvas'); bufNovo = document.createElement('canvas');
      ctxAnt = bufAnt.getContext('2d'); ctxNovo = bufNovo.getContext('2d');
    }
    if (bufAnt && bufNovo && (bufAnt.width !== canvas.width || bufAnt.height !== canvas.height)) {
      bufAnt.width = canvas.width; bufAnt.height = canvas.height;
      bufNovo.width = canvas.width; bufNovo.height = canvas.height;
    }
    if (ctxAnt && ctxNovo) {
      ctxAnt.setTransform(dprAtual, 0, 0, dprAtual, 0, 0); ctxNovo.setTransform(dprAtual, 0, 0, dprAtual, 0, 0);
      ctxAnt.lineCap = 'round'; ctxAnt.lineJoin = 'round'; ctxNovo.lineCap = 'round'; ctxNovo.lineJoin = 'round';
    }
  }

  function calcularTempos() {
    const slides = config.slides.length ? config.slides : [{ texto: 'STOMP', efeito: 'slam' as const }];
    const segPorBatida = config.bpm && config.bpm > 0 ? 60 / config.bpm : null;
    const duracoes = slides.map((s) => {
      if (s.batidas && segPorBatida) return Math.max(0.3, s.batidas * segPorBatida);
      if (s.duracao) return Math.max(0.3, s.duracao);
      if (segPorBatida) return Math.max(0.3, segPorBatida * 4);
      return 1.8;
    });
    const total = duracoes.reduce((a, b) => a + b, 0);
    return { slides, duracoes, total, segPorBatida };
  }

  function ajustarTamanho() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const r = parent.getBoundingClientRect();
    dprAtual = Math.min(window.devicePixelRatio || 1, 2);
    largura = Math.max(160, Math.round(r.width));
    altura = Math.max(100, Math.round(r.height));
    canvas.width = largura * dprAtual; canvas.height = altura * dprAtual;
    ctx = canvas.getContext('2d');
    if (ctx) { ctx.setTransform(dprAtual, 0, 0, dprAtual, 0, 0); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; }
  }

  function desenharInstante(tSegundos: number) {
    if (!ctx) return;
    const { slides, duracoes, total, segPorBatida } = calcularTempos();
    const ehUmaVez = config.modo === 'umaVez';
    const chegouAoFim = ehUmaVez && total > 0 && tSegundos >= total;
    const tCiclo = ehUmaVez ? clamp(tSegundos, 0, total) : ((tSegundos % total) + total) % total;
    let acum = 0, idx = 0, tLocal = 0;
    if (chegouAoFim) {
      idx = slides.length - 1;
      tLocal = duracoes[idx] ?? 1.8;
    } else {
      for (let i = 0; i < slides.length; i++) {
        const dur = duracoes[i] ?? 1.8;
        if (tCiclo < acum + dur) { idx = i; tLocal = tCiclo - acum; break; }
        acum += dur;
      }
    }
    const slideAtual = slides[idx];
    if (!slideAtual) return;
    const durAtual = duracoes[idx] ?? 1.8;
    if (idx !== ultimoSlideIdx) { ultimoSlideIdx = idx; config.aoMudarSlide?.(idx, slideAtual); }
    const tNorm = reduzMovimento ? 1 : clamp(tLocal / durAtual);
    ultimoProgressoSlide = tNorm; ultimoProgressoTotal = total > 0 ? tCiclo / total : 0;
    const fonte = config.fonte ?? FONTE_PADRAO;

    let fatorPulso = 1;
    if (!reduzMovimento && config.pulsoCamera && segPorBatida) {
      const faseBatida = (tSegundos % segPorBatida) / segPorBatida;
      fatorPulso = 1 + Math.exp(-faseBatida * 7.5) * 0.045;
    }

    const transicao = slideAtual.transicao ?? 'corte';
    const durTrans = Math.min(slideAtual.duracaoTransicao ?? 0.32, durAtual * 0.45);
    if (!reduzMovimento && slides.length > 1 && transicao !== 'corte' && tLocal < durTrans) {
      garantirBuffers();
      const idxAnt = (idx - 1 + slides.length) % slides.length;
      const slideAnt = slides[idxAnt];
      if (ctxAnt && ctxNovo && bufAnt && bufNovo && slideAnt) {
        renderizarSlide(ctxAnt, largura, altura, slideAnt, 0.99, tSegundos, fonte, 1);
        renderizarSlide(ctxNovo, largura, altura, slideAtual, tNorm, tSegundos, fonte, fatorPulso);
        comporTransicao(ctx, bufAnt, bufNovo, largura, altura, transicao, resolverPaleta(slideAtual.tema).acc, tLocal / durTrans);
      }
    } else {
      renderizarSlide(ctx, largura, altura, slideAtual, tNorm, tSegundos, fonte, fatorPulso);
    }

    const pal = resolverPaleta(slideAtual.tema);
    const corHud = slideAtual.efeito === 'wipeDiag' ? pal.bg : pal.acc;
    if (config.mostrarProgresso !== false) {
      ctx.fillStyle = pal.ghost; ctx.fillRect(0, altura - 4, largura, 4);
      ctx.fillStyle = corHud; ctx.fillRect(0, altura - 4, largura * ultimoProgressoTotal, 4);
    }
    if (config.mostrarContador !== false) {
      ctx.fillStyle = slideAtual.efeito === 'wipeDiag' ? pal.bg : pal.fg;
      ctx.globalAlpha = 0.45; ctx.font = '700 10px monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
      ctx.fillText(`${String(idx + 1).padStart(2, '0')}/${String(slides.length).padStart(2, '0')}`, largura - 14, 12);
      ctx.globalAlpha = 1;
    }
    config.aoAtualizarFrame?.(tCiclo, total);
    if (chegouAoFim && !finalizado) {
      finalizado = true;
      pausado = true;
      pararLoop();
      config.aoTerminar?.();
    }
  }

  function deveRodar(): boolean { return !pausado && !finalizado && visivelNaTela && abaAtiva; }
  function pararLoop() { if (frameId !== null) { cancelAnimationFrame(frameId); frameId = null; } }
  function loop(agora: number) {
    if (!deveRodar()) { frameId = null; return; }
    const dt = Math.min(0.05, (agora - ultimoMs) / 1000); ultimoMs = agora;
    tempoAcumulado += dt * (config.velocidade ?? 1);
    desenharInstante(tempoAcumulado); frameId = requestAnimationFrame(loop);
  }
  function iniciarLoop() { if (!deveRodar() || frameId !== null) return; ultimoMs = performance.now(); frameId = requestAnimationFrame(loop); }
  function irParaSlide(indice: number) {
    const { slides, duracoes } = calcularTempos();
    const alvo = ((indice % slides.length) + slides.length) % slides.length;
    let soma = 0; for (let i = 0; i < alvo; i++) soma += duracoes[i] ?? 0;
    tempoAcumulado = soma + 0.001; desenharInstante(tempoAcumulado);
  }

  const ro = new ResizeObserver(() => { ajustarTamanho(); desenharInstante(tempoAcumulado); });
  if (canvas.parentElement) ro.observe(canvas.parentElement);
  const io = new IntersectionObserver((entries) => {
    visivelNaTela = entries[0]?.isIntersecting ?? true;
    if (visivelNaTela) iniciarLoop(); else pararLoop();
  }, { rootMargin: '60px' });
  io.observe(canvas);
  const aoMudarVisibilidade = () => { abaAtiva = !document.hidden; if (abaAtiva) iniciarLoop(); else pararLoop(); };
  document.addEventListener('visibilitychange', aoMudarVisibilidade);

  ajustarTamanho(); desenharInstante(tempoAcumulado); iniciarLoop();

  return {
    pausar() { pausado = true; pararLoop(); },
    retomar() {
      if (finalizado) {
        finalizado = false;
        tempoAcumulado = 0.001;
        ultimoSlideIdx = -1;
      }
      pausado = false;
      iniciarLoop();
    },
    alternarPausa() {
      if (finalizado) {
        finalizado = false;
        pausado = false;
        tempoAcumulado = 0.001;
        ultimoSlideIdx = -1;
        desenharInstante(tempoAcumulado);
        iniciarLoop();
        return pausado;
      }
      pausado = !pausado;
      if (pausado) pararLoop(); else iniciarLoop();
      return pausado;
    },
    avancar() { finalizado = false; irParaSlide(ultimoSlideIdx + 1); },
    voltar() { finalizado = false; irParaSlide(ultimoSlideIdx - 1); },
    reiniciar() { finalizado = false; pausado = false; tempoAcumulado = 0.001; ultimoSlideIdx = -1; desenharInstante(tempoAcumulado); iniciarLoop(); },
    irParaSlide,
    renderizarEm(tempoSegundos: number) { tempoAcumulado = Math.max(0, tempoSegundos); desenharInstante(tempoAcumulado); },
    obterEstado() {
      const { slides, total } = calcularTempos();
      const tempoAtual = config.modo === 'umaVez' ? clamp(tempoAcumulado, 0, total) : tempoAcumulado % total;
      return { indiceAtual: Math.max(0, ultimoSlideIdx), totalSlides: slides.length, pausado, tempoAtual, duracaoTotal: total, progressoSlide: ultimoProgressoSlide, progressoTotal: ultimoProgressoTotal };
    },
    atualizarConfig(novaConfig: StompConfig) {
      const modoAnterior = config.modo;
      config = novaConfig;
      if (modoAnterior === 'umaVez' && novaConfig.modo !== 'umaVez' && finalizado) {
        finalizado = false;
        pausado = false;
        iniciarLoop();
      }
      desenharInstante(tempoAcumulado);
    },
    destruir() { pararLoop(); ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', aoMudarVisibilidade); },
  };
}