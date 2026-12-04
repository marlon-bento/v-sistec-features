/*
========
Motor matemático de cores e contraste WCAG 2.1 da biblioteca wcag-guard.
Suporta #rgb, #rgba, #rrggbb, #rrggbbaa, rgb(), rgba(), hsl(), hsla(),
cores nomeadas CSS e composição alpha real (alpha blending) sobre fundos.
========
*/

export interface CorRgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

const CORES_NOMEADAS: Record<string, [number, number, number, number]> = {
  transparent: [0, 0, 0, 0],
  black: [0, 0, 0, 1],
  white: [255, 255, 255, 1],
  red: [255, 0, 0, 1],
  green: [0, 128, 0, 1],
  blue: [0, 0, 255, 1],
  yellow: [255, 255, 0, 1],
  cyan: [0, 255, 255, 1],
  aqua: [0, 255, 255, 1],
  magenta: [255, 0, 255, 1],
  gray: [128, 128, 128, 1],
  grey: [128, 128, 128, 1],
  silver: [192, 192, 192, 1],
  navy: [0, 0, 128, 1],
  teal: [0, 128, 128, 1],
  orange: [255, 165, 0, 1],
  purple: [128, 0, 128, 1],
};

function hslParaRgb(h: number, s: number, l: number): [number, number, number] {
  const sn = s / 100;
  const ln = l / 100;
  const c = (1 - Math.abs(2 * ln - 1)) * sn;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = ln - c / 2;

  let r = 0;
  let g = 0;
  let b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255),
  ];
}

// Converte qualquer string de cor CSS válida em { r, g, b, a }
export function parsearCor(valor: string | null | undefined): CorRgba | null {
  if (!valor || typeof valor !== "string") return null;
  const limpo = valor.trim().toLowerCase().replace(/\s*!important\s*$/, "");

  const nomeada = CORES_NOMEADAS[limpo];
  if (nomeada) {
    const [r, g, b, a] = nomeada;
    return { r, g, b, a };
  }

  const hex3 = /^#([0-9a-f]{3})$/i.exec(limpo);
  if (hex3?.[1]) {
    const bruto = hex3[1];
    return {
      r: parseInt(bruto.charAt(0) + bruto.charAt(0), 16),
      g: parseInt(bruto.charAt(1) + bruto.charAt(1), 16),
      b: parseInt(bruto.charAt(2) + bruto.charAt(2), 16),
      a: 1,
    };
  }

  const hex4 = /^#([0-9a-f]{4})$/i.exec(limpo);
  if (hex4?.[1]) {
    const bruto = hex4[1];
    const alfa = parseInt(bruto.charAt(3) + bruto.charAt(3), 16);
    return {
      r: parseInt(bruto.charAt(0) + bruto.charAt(0), 16),
      g: parseInt(bruto.charAt(1) + bruto.charAt(1), 16),
      b: parseInt(bruto.charAt(2) + bruto.charAt(2), 16),
      a: Number((alfa / 255).toFixed(3)),
    };
  }

  const hex6 = /^#([0-9a-f]{6})$/i.exec(limpo);
  if (hex6?.[1]) {
    const bruto = hex6[1];
    return {
      r: parseInt(bruto.slice(0, 2), 16),
      g: parseInt(bruto.slice(2, 4), 16),
      b: parseInt(bruto.slice(4, 6), 16),
      a: 1,
    };
  }

  const hex8 = /^#([0-9a-f]{8})$/i.exec(limpo);
  if (hex8?.[1]) {
    const bruto = hex8[1];
    return {
      r: parseInt(bruto.slice(0, 2), 16),
      g: parseInt(bruto.slice(2, 4), 16),
      b: parseInt(bruto.slice(4, 6), 16),
      a: Number((parseInt(bruto.slice(6, 8), 16) / 255).toFixed(3)),
    };
  }

  // Suporta rgb(r, g, b), rgba(r, g, b, a) e sintaxe moderna rgb(r g b / a)
  const rgb =
    /^rgba?\(\s*([\d.]+)\s*[,\s]\s*([\d.]+)\s*[,\s]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+\%?))?\s*\)$/.exec(
      limpo
    );
  if (rgb?.[1] && rgb[2] && rgb[3]) {
    let a = 1;
    if (rgb[4] !== undefined) {
      a = rgb[4].endsWith("%") ? parseFloat(rgb[4]) / 100 : parseFloat(rgb[4]);
    }
    return {
      r: Math.min(255, Math.max(0, Math.round(parseFloat(rgb[1])))),
      g: Math.min(255, Math.max(0, Math.round(parseFloat(rgb[2])))),
      b: Math.min(255, Math.max(0, Math.round(parseFloat(rgb[3])))),
      a: Math.min(1, Math.max(0, a)),
    };
  }

  const hsl =
    /^hsla?\(\s*([\d.]+)(?:deg)?\s*[,\s]\s*([\d.]+)\%\s*[,\s]\s*([\d.]+)\%(?:\s*[,/]\s*([\d.]+\%?))?\s*\)$/.exec(
      limpo
    );
  if (hsl?.[1] && hsl[2] && hsl[3]) {
    const h = ((parseFloat(hsl[1]) % 360) + 360) % 360;
    const [r, g, b] = hslParaRgb(h, parseFloat(hsl[2]), parseFloat(hsl[3]));
    let a = 1;
    if (hsl[4] !== undefined) {
      a = hsl[4].endsWith("%") ? parseFloat(hsl[4]) / 100 : parseFloat(hsl[4]);
    }
    return { r, g, b, a: Math.min(1, Math.max(0, a)) };
  }

  return null;
}

// Compõe uma camada semitransparente (frente) sobre um fundo opaco (Porter-Duff source-over)
export function comporSobreFundo(frente: CorRgba, fundo: CorRgba): CorRgba {
  const a = Math.max(0, Math.min(1, frente.a));
  return {
    r: Math.round(frente.r * a + fundo.r * (1 - a)),
    g: Math.round(frente.g * a + fundo.g * (1 - a)),
    b: Math.round(frente.b * a + fundo.b * (1 - a)),
    a: 1,
  };
}

// Formata um objeto CorRgba em hexadecimal legível (#rrggbb)
export function formatarHex(cor: CorRgba): string {
  const h = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  return `#${h(cor.r)}${h(cor.g)}${h(cor.b)}`;
}

// Calcula a luminância relativa WCAG 2.1 de uma cor RGB opaca
export function luminanciaRelativa(cor: CorRgba): number {
  const linearizar = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * linearizar(cor.r) + 0.7152 * linearizar(cor.g) + 0.0722 * linearizar(cor.b);
}

// Calcula a razão de contraste WCAG 2.1 (1.0 a 21.0) entre duas cores
export function calcularContraste(
  corTexto: string | CorRgba | null | undefined,
  corFundo: string | CorRgba | null | undefined,
  corBaseComposicao: string | CorRgba = "#ffffff"
): number | null {
  const fg = typeof corTexto === "string" ? parsearCor(corTexto) : corTexto;
  const bg = typeof corFundo === "string" ? parsearCor(corFundo) : corFundo;
  const base =
    (typeof corBaseComposicao === "string" ? parsearCor(corBaseComposicao) : corBaseComposicao) || {
      r: 255,
      g: 255,
      b: 255,
      a: 1,
    };

  if (!fg || !bg) return null;

  const fundoFinal = bg.a < 1 ? comporSobreFundo(bg, base) : bg;
  const frenteFinal = fg.a < 1 ? comporSobreFundo(fg, fundoFinal) : fg;

  const l1 = luminanciaRelativa(frenteFinal);
  const l2 = luminanciaRelativa(fundoFinal);
  const maior = Math.max(l1, l2);
  const menor = Math.min(l1, l2);
  return Number(((maior + 0.05) / (menor + 0.05)).toFixed(2));
}

// Retorna o limite mínimo WCAG 2.1 conforme nível (AA/AAA) e tamanho da fonte
export function obterMinimoWcag(
  nivel: "AA" | "AAA",
  tamanhoFontePx = 16,
  pesoFonte = 400
): number {
  const textoGrande = tamanhoFontePx >= 24 || (tamanhoFontePx >= 18.66 && pesoFonte >= 700);
  if (nivel === "AAA") return textoGrande ? 4.5 : 7.0;
  return textoGrande ? 3.0 : 4.5;
}