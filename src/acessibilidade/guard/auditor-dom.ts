/*
========
Motor de auditoria WCAG 2.1 em DOM real (navegador, Playwright, Cypress ou modo dev).
Zero hardcode: percorre todos os elementos visíveis da página, lê cores sólidas e
gradientes (linear-gradient / radial-gradient) subindo a árvore do DOM com composição
alpha real e acusa textos (WCAG 1.4.3 / 1.4.6) e campos de formulário (WCAG 1.4.11)
abaixo do contraste mínimo, respeitando a isenção WCAG para controles desabilitados
e ignorando textos ocultos apenas para leitores de tela (sr-only).
========
*/

import {
  calcularContraste,
  comporSobreFundo,
  formatarHex,
  obterMinimoWcag,
  parsearCor,
  type CorRgba,
} from "./cor";

export interface OpcoesAuditoriaDom {
  raiz?: ParentNode;
  nivel?: "AA" | "AAA";
  verificarCamposFormulario?: boolean;
  ignorarSeletores?: string[];
}

export interface ViolacaoDomWcag {
  criterio: "1.4.3" | "1.4.6" | "1.4.11";
  seletor: string;
  texto: string;
  corFrente: string;
  corFundoEfetivo: string;
  contraste: number;
  minimoExigido: number;
  elemento?: Element;
}

function elementoVisivel(el: Element): boolean {
  const estilo = window.getComputedStyle(el);
  if (
    estilo.display === "none" ||
    estilo.visibility === "hidden" ||
    parseFloat(estilo.opacity) === 0
  ) {
    return false;
  }
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return false;

  // Ignora elementos visualmente ocultos para leitores de tela (padrão sr-only 1x1px / clip)
  if (rect.width <= 2 && rect.height <= 2 && estilo.overflow === "hidden") {
    return false;
  }
  if (estilo.clipPath === "inset(50%)" || estilo.clip === "rect(0px, 0px, 0px, 0px)") {
    return false;
  }

  return true;
}

function estaDesabilitado(el: Element): boolean {
  if (
    el.hasAttribute("disabled") ||
    el.getAttribute("aria-disabled") === "true" ||
    el.matches(":disabled")
  ) {
    return true;
  }
  const ancestralDesabilitado = el.closest("[disabled], [aria-disabled='true']");
  return Boolean(ancestralDesabilitado);
}

function possuiTextoDireto(el: Element): boolean {
  for (const no of Array.from(el.childNodes)) {
    if (no.nodeType === Node.TEXT_NODE && no.textContent && no.textContent.trim().length > 0) {
      return true;
    }
  }
  return false;
}

/**
 * Extrai a cor média representativa de um background-image com linear-gradient / radial-gradient.
 */
function extrairCorDeGradiente(backgroundImage: string): CorRgba | null {
  if (!backgroundImage || backgroundImage === "none") return null;
  if (!/gradient\(/i.test(backgroundImage)) return null;

  const matches = backgroundImage.match(/rgba?\([^)]+\)|#[0-9a-f]{3,8}/gi);
  if (!matches || matches.length === 0) return null;

  const coresValidas: CorRgba[] = [];
  for (const m of matches) {
    const parsed = parsearCor(m);
    if (parsed && parsed.a > 0) {
      coresValidas.push(parsed);
    }
  }
  if (coresValidas.length === 0) return null;

  // Em gradientes horizontais (ex.: 90deg ou to right), a leitura inicia na primeira parada
  if (/linear-gradient\(\s*(?:90deg|to\s+right)/i.test(backgroundImage)) {
    return coresValidas[0]!;
  }

  const soma = coresValidas.reduce(
    (acc, c) => ({
      r: acc.r + c.r,
      g: acc.g + c.g,
      b: acc.b + c.b,
      a: acc.a + c.a,
    }),
    { r: 0, g: 0, b: 0, a: 0 }
  );

  return {
    r: Math.round(soma.r / coresValidas.length),
    g: Math.round(soma.g / coresValidas.length),
    b: Math.round(soma.b / coresValidas.length),
    a: Number((soma.a / coresValidas.length).toFixed(3)),
  };
}
function possuiImagemDeFundo(el: Element, estilo: CSSStyleDeclaration): boolean {
  if (/url\(/i.test(estilo.backgroundImage)) {
    return true;
  }

  // Verifica se o container possui uma <img> de banner posicionada atras do conteudo
  for (const filho of Array.from(el.children)) {
    if (filho.tagName === "IMG") {
      const estImg = window.getComputedStyle(filho);
      if (
        estImg.display !== "none" &&
        estImg.visibility !== "hidden" &&
        (estImg.position === "absolute" || estImg.position === "fixed" || estImg.objectFit === "cover")
      ) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Sobe a árvore do DOM compondo todas as camadas (background-color, gradientes e imagens de fundo)
 * até atingir um fundo opaco.
 */
export function resolverFundoEfetivoDom(el: Element): CorRgba {
  const camadas: CorRgba[] = [];
  let atual: Element | null = el;
  let baseFotograficaDetectada = false;

  const extrairCamadasEstilo = (estilo: CSSStyleDeclaration, fatorPai: number) => {
    const opacidade = parseFloat(estilo.opacity);
    const fator = (Number.isFinite(opacidade) ? opacidade : 1) * fatorPai;

    const corSolida = parsearCor(estilo.backgroundColor);
    if (corSolida && corSolida.a > 0) {
      camadas.unshift({
        ...corSolida,
        a: Number((corSolida.a * fator).toFixed(3)),
      });
    }

    const corGradiente = extrairCorDeGradiente(estilo.backgroundImage);
    if (corGradiente && corGradiente.a > 0) {
      camadas.unshift({
        ...corGradiente,
        a: Number((corGradiente.a * fator).toFixed(3)),
      });
    }
  };

  while (atual) {
    const estilo = window.getComputedStyle(atual);
    const opacidadeAtual = parseFloat(estilo.opacity);
    const fatorOpacidade = Number.isFinite(opacidadeAtual) ? opacidadeAtual : 1;

    // Verifica pseudo-elementos ::after e ::before que frequentemente aplicam overlays sobre banners
    for (const pseudo of ["::after", "::before"] as const) {
      const estiloPseudo = window.getComputedStyle(atual, pseudo);
      const alturaPseudo = parseFloat(estiloPseudo.height);
      const larguraPseudo = parseFloat(estiloPseudo.width);
      const ehFileteDecorativo =
        (Number.isFinite(alturaPseudo) && alturaPseudo > 0 && alturaPseudo <= 8) ||
        (Number.isFinite(larguraPseudo) && larguraPseudo > 0 && larguraPseudo <= 8);

      if (
        !ehFileteDecorativo &&
        estiloPseudo.content &&
        estiloPseudo.content !== "none" &&
        estiloPseudo.display !== "none"
      ) {
        extrairCamadasEstilo(estiloPseudo, fatorOpacidade);
      }
    }

    extrairCamadasEstilo(estilo, 1);

    if (camadas.length > 0 && camadas[0]!.a >= 0.99) {
      break;
    }

    // Se encontrou foto de banner (background-image: url ou <img> cover/absolute), usa base escura conservadora
    if (possuiImagemDeFundo(atual, estilo)) {
      baseFotograficaDetectada = true;
      break;
    }

    atual = atual.parentElement;
  }

  let resultado: CorRgba = baseFotograficaDetectada
    ? { r: 30, g: 41, b: 59, a: 1 } // #1e293b (base escura para banners fotograficos)
    : { r: 255, g: 255, b: 255, a: 1 };

  for (const camada of camadas) {
    resultado = comporSobreFundo(camada, resultado);
  }
  return resultado;
}

function descreverSeletor(el: Element): string {
  const partes: string[] = [];
  let atual: Element | null = el;
  let passos = 0;

  while (atual && passos < 4) {
    let parte = atual.tagName.toLowerCase();
    if (atual.id) {
      partes.unshift(`${parte}#${atual.id}`);
      break;
    }
    const classes = Array.from(atual.classList)
      .filter((c) => !c.startsWith("wcag-guard-"))
      .slice(0, 2);
    if (classes.length > 0) {
      parte += `.${classes.join(".")}`;
    }
    partes.unshift(parte);
    atual = atual.parentElement;
    passos += 1;
  }
  return partes.join(" > ");
}

/**
 * Audita todos os elementos visíveis no DOM atual sem nenhuma classe hardcoded.
 */
export function auditarDomWcag(opcoes: OpcoesAuditoriaDom = {}): ViolacaoDomWcag[] {
  const raiz = opcoes.raiz ?? document.body;
  const nivel = opcoes.nivel ?? "AA";
  const verificarCampos = opcoes.verificarCamposFormulario ?? true;
  const ignorar = opcoes.ignorarSeletores ?? ["script", "style", "noscript", "svg", "path"];

  const violacoes: ViolacaoDomWcag[] = [];
  const elementos = Array.from(raiz.querySelectorAll("*"));

  for (const el of elementos) {
    if (ignorar.some((sel) => el.matches(sel))) continue;
    if (!elementoVisivel(el)) continue;
    if (estaDesabilitado(el)) continue;

    const estilo = window.getComputedStyle(el);

    // 1. Auditoria de texto visível (WCAG 1.4.3 AA / 1.4.6 AAA)
    if (possuiTextoDireto(el)) {
      const corTextoRaw = parsearCor(estilo.color);
      if (!corTextoRaw) continue;

      const opacidade = parseFloat(estilo.opacity);
      const corTexto: CorRgba = {
        ...corTextoRaw,
        a: corTextoRaw.a * (Number.isFinite(opacidade) ? opacidade : 1),
      };
      const fundoEfetivo = resolverFundoEfetivoDom(el);
      const contraste = calcularContraste(corTexto, fundoEfetivo, fundoEfetivo);

      const tamanhoPx = parseFloat(estilo.fontSize) || 16;
      const peso = parseInt(estilo.fontWeight, 10) || 400;
      const minimo = obterMinimoWcag(nivel, tamanhoPx, peso);

      if (contraste !== null && contraste < minimo) {
        violacoes.push({
          criterio: nivel === "AAA" ? "1.4.6" : "1.4.3",
          seletor: descreverSeletor(el),
          texto: (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60),
          corFrente: formatarHex(comporSobreFundo(corTexto, fundoEfetivo)),
          corFundoEfetivo: formatarHex(fundoEfetivo),
          contraste,
          minimoExigido: minimo,
          elemento: el,
        });
      }
    }

    // 2. Auditoria de contorno/contraste para campos de formulário (WCAG 1.4.11 >= 3:1)
    if (verificarCampos && el.matches("input, select, textarea, [role='switch'], [role='checkbox'], [role='radio']")) {
      const fundoControle = resolverFundoEfetivoDom(el);
      const fundoPai = el.parentElement
        ? resolverFundoEfetivoDom(el.parentElement)
        : { r: 255, g: 255, b: 255, a: 1 };
      const bordaCor = parsearCor(estilo.borderTopColor);
      const larguraBorda = parseFloat(estilo.borderTopWidth) || 0;

      const contrasteFundo = calcularContraste(fundoControle, fundoPai, fundoPai) ?? 1;
      const contrasteBorda =
        larguraBorda > 0 && bordaCor && bordaCor.a > 0
          ? calcularContraste(bordaCor, fundoPai, fundoPai) ?? 1
          : 1;

      const melhorContraste = Math.max(contrasteFundo, contrasteBorda);
      if (melhorContraste < 3.0) {
        violacoes.push({
          criterio: "1.4.11",
          seletor: descreverSeletor(el),
          texto: (el.getAttribute("placeholder") || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 60),
          corFrente: formatarHex(larguraBorda > 0 && bordaCor ? bordaCor : fundoControle),
          corFundoEfetivo: formatarHex(fundoPai),
          contraste: melhorContraste,
          minimoExigido: 3.0,
          elemento: el,
        });
      }
    }
  }

  return violacoes;
}

/**
 * Ativa um monitor visual em tempo real no navegador (ex.: localhost).
 * Destaca com borda vermelha tracejada apenas elementos que realmente violam WCAG.
 */
export function ativarMonitorWcagDev(opcoes: OpcoesAuditoriaDom = {}): () => void {
  let temporizador: ReturnType<typeof setTimeout> | null = null;

  const executar = () => {
    document.querySelectorAll("[data-wcag-guard-erro]").forEach((el) => {
      (el as HTMLElement).style.removeProperty("outline");
      el.removeAttribute("data-wcag-guard-erro");
    });

    const violacoes = auditarDomWcag(opcoes);
    if (violacoes.length > 0) {
      console.groupCollapsed(`[wcag-guard] ${violacoes.length} falha(s) de contraste nesta tela`);
      for (const v of violacoes) {
        console.warn(
          `[WCAG ${v.criterio}] ${v.contraste}:1 (mín ${v.minimoExigido}:1) | ${v.corFrente} sobre ${v.corFundoEfetivo} | ${v.seletor} -> "${v.texto}"`,
          v.elemento
        );
        if (v.elemento instanceof HTMLElement) {
          v.elemento.setAttribute("data-wcag-guard-erro", `${v.contraste}:1`);
          v.elemento.style.setProperty("outline", "2px dashed #ef4444", "important");
        }
      }
      console.groupEnd();
    }
  };

  const agendar = () => {
    if (temporizador) clearTimeout(temporizador);
    temporizador = setTimeout(executar, 350);
  };

  const observador = new MutationObserver(agendar);
  observador.observe(document.documentElement, {
    attributes: true,
    childList: true,
    subtree: true,
    attributeFilter: ["class", "style", "data-theme", "data-bs-theme", "data-acessibilidade-contraste"],
  });

  agendar();

  return () => {
    if (temporizador) clearTimeout(temporizador);
    observador.disconnect();
  };
}
