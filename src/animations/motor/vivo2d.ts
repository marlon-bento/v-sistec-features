/* ============================================================================
   motor/vivo2d.ts
   Motor completo Vivo2D em Canvas 2D HiDPI (60 FPS):
   - Easings e timeline por etapas (etapa)
   - Eye-tracking (calcularOlhar)
   - Física de mola (MolaFisica) e Partículas com vento (SistemaParticulas)
   - Gerenciador de Sprites PNG transparentes (desenharSprite)
   - Debug de pivôs e hitboxes (desenharDebugPivo)
   ============================================================================ */

export interface Vetor2D {
  x: number;
  y: number;
}

export type MapaSprites = Record<string, HTMLImageElement>;

export interface ContextoFrame {
  ctx: CanvasRenderingContext2D;
  largura: number;
  altura: number;
  progresso: number;
  tempo: number;
  dt: number;
  mouseX: number;
  mouseY: number;
  mouseVx: number;
  modoFisica: boolean;
  debugRig: boolean;
  sprites: MapaSprites;
}

export interface ControladorCena {
  desenhar: (frame: ContextoFrame) => void;
  aoClicar?: (x: number, y: number, largura: number, altura: number) => void;
  aoPressionar?: (x: number, y: number) => boolean;
  aoMover?: (x: number, y: number) => void;
  aoSoltar?: () => void;
}

export type CategoriaCena =
  | 'revista'
  | 'crc'
  | 'programacao'
  | 'campus'
  | 'ia'
  | 'redes'
  | 'jogos'
  | 'ciencia';

export interface DefinicaoCena {
  id: string;
  categoria: CategoriaCena;
  titulo: string;
  descricao: string;
  suportaFisica?: boolean;
  criar: () => ControladorCena;
}

export function limitar(valor: number, min = 0, max = 1): number {
  return Math.max(min, Math.min(max, valor));
}

export function etapa(progresso: number, inicio: number, fim: number): number {
  return limitar((progresso - inicio) / Math.max(0.0001, fim - inicio));
}

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutBack(t: number): number {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

export function retanguloArredondado(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const raio = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + raio, y);
  ctx.arcTo(x + w, y, x + w, y + h, raio);
  ctx.arcTo(x + w, y + h, x, y + h, raio);
  ctx.arcTo(x, y + h, x, y, raio);
  ctx.arcTo(x, y, x + w, y, raio);
  ctx.closePath();
}

export function calcularOlhar(
  olhoX: number,
  olhoY: number,
  mouseX: number,
  mouseY: number,
  raioMax = 4
): Vetor2D {
  const dx = mouseX - olhoX;
  const dy = mouseY - olhoY;
  const dist = Math.hypot(dx, dy) || 1;
  const forca = Math.min(1, dist / 180);
  return { x: (dx / dist) * raioMax * forca, y: (dy / dist) * raioMax * forca };
}

export function desenharFundoClean(
  ctx: CanvasRenderingContext2D,
  largura: number,
  altura: number,
  corBorda = '#f1f5f9'
): void {
  const grad = ctx.createRadialGradient(
    largura * 0.5,
    altura * 0.4,
    20,
    largura * 0.5,
    altura * 0.5,
    largura * 0.72
  );
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(1, corBorda);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, largura, altura);
}

export function carregarSprites(urls: Record<string, string>): MapaSprites {
  const mapa: MapaSprites = {};
  Object.entries(urls).forEach(([nome, url]) => {
    const img = new Image();
    img.src = url;
    mapa[nome] = img;
  });
  return mapa;
}

export function desenharSprite(
  ctx: CanvasRenderingContext2D,
  sprites: MapaSprites,
  nome: string,
  cx: number,
  cy: number,
  largura: number,
  rot = 0,
  alpha = 1
): void {
  const im = sprites[nome];
  if (!im || !im.complete || im.naturalWidth === 0 || alpha <= 0.01) return;
  const altura = (im.naturalHeight / im.naturalWidth) * largura;
  ctx.save();
  ctx.globalAlpha = limitar(alpha, 0, 1);
  ctx.translate(cx, cy);
  if (rot) ctx.rotate(rot);
  ctx.drawImage(im, -largura / 2, -altura / 2, largura, altura);
  ctx.restore();
}

export function desenharDebugPivo(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  label = ''
): void {
  ctx.save();
  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y);
  ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 6);
  ctx.stroke();
  ctx.fillStyle = '#2563eb';
  ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill();
  if (label) {
    ctx.font = '600 10px monospace';
    ctx.fillText(label, x + 7, y - 4);
  }
  ctx.restore();
}

export class MolaFisica {
  valor = 0;
  velocidade = 0;
  impulso(forca: number): void { this.velocidade += forca; }
  passo(dt: number): number {
    const acc = -190 * this.valor - 13 * this.velocidade;
    this.velocidade += acc * dt;
    this.valor += this.velocidade * dt;
    return this.valor;
  }
}

interface Particula {
  x: number; y: number; vx: number; vy: number;
  vida: number; maxVida: number; raio: number; cor: string;
  tipo: 'vapor' | 'estrela' | 'faisca';
}

export class SistemaParticulas {
  private lista: Particula[] = [];

  emitir(cfg: Partial<Particula> & { x: number; y: number }): void {
    if (this.lista.length > 90) return;
    this.lista.push({
      x: cfg.x, y: cfg.y,
      vx: cfg.vx ?? 0, vy: cfg.vy ?? -1,
      vida: 0, maxVida: cfg.maxVida ?? 1.5,
      raio: cfg.raio ?? 8, cor: cfg.cor ?? '#94a3b8',
      tipo: cfg.tipo ?? 'vapor'
    });
  }

  atualizarEDesenhar(ctx: CanvasRenderingContext2D, dt: number, ventoX = 0): void {
    for (let i = this.lista.length - 1; i >= 0; i--) {
      const p = this.lista[i];
      if (!p) continue;
      p.vida += dt;
      if (p.vida >= p.maxVida) { this.lista.splice(i, 1); continue; }
      const u = p.vida / p.maxVida;
      p.x += (p.vx + ventoX * 0.22) * dt * 60;
      p.y += p.vy * dt * 60;
      if (p.tipo === 'estrela') p.vy += 0.065;

      ctx.save();
      ctx.globalAlpha = limitar(Math.sin(u * Math.PI) * 0.85);
      if (p.tipo === 'vapor') {
        const r = p.raio * (0.65 + u * 1.45);
        const g = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, r);
        g.addColorStop(0, 'rgba(148,163,184,0.45)');
        g.addColorStop(1, 'rgba(148,163,184,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      } else if (p.tipo === 'estrela') {
        ctx.translate(p.x, p.y); ctx.rotate(u * 4.5);
        ctx.fillStyle = p.cor;
        const s = p.raio * (1 - u * 0.35);
        ctx.beginPath();
        ctx.moveTo(0, -s); ctx.lineTo(s * 0.3, -s * 0.3);
        ctx.lineTo(s, 0); ctx.lineTo(s * 0.3, s * 0.3);
        ctx.lineTo(0, s); ctx.lineTo(-s * 0.3, s * 0.3);
        ctx.lineTo(-s, 0); ctx.lineTo(-s * 0.3, -s * 0.3);
        ctx.closePath(); ctx.fill();
      } else {
        ctx.fillStyle = p.cor;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.raio * (1 - u * 0.4), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }
}