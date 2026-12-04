/*
========
Motor de auditoria estatica agnostica da biblioteca wcag-guard.
Analisa arquivos CSS, Vue e HTML sem dependencias externas, suportando blocos
aninhados (@media, @supports, @layer), variaveis CSS (--*) com fallbacks aninhados,
mistura de cores color-mix(in srgb, ...), composicao alpha (rgba), simulacao automatica
nos temas Light, Dark (Tabler) e Alto Contraste, vazamento universal de variaveis,
folhas de estilo orfas e tipografia fixa em px.
========
*/

import fs from "node:fs";
import path from "node:path";
import { calcularContraste, formatarHex, obterMinimoWcag, parsearCor, type CorRgba } from "./cor";

export type TemaAuditado = "light" | "dark" | "alto-contraste";

export interface OpcoesAuditoriaEstatica {
  // Diretorio raiz do projeto
  raiz: string;
  // Diretorio de codigo-fonte relativo a raiz (padrao: "src")
  diretorioFonte?: string;
  // Nivel WCAG exigido para Alto Contraste (AA ou AAA)
  nivel?: "AA" | "AAA";
  // Extensoes analisadas (padrao: [".css", ".vue", ".html"])
  extensoes?: string[];
  // Pastas ignoradas na varredura
  ignorarPastas?: string[];
  // Seletor que identifica tema de alto contraste (auto-detectado se omitido)
  seletorAltoContraste?: string;
  // Arquivo de entrada para validar imports CSS
  arquivoEntrada?: string;
  // Diretorio de paginas para exigir cobertura no tema de alto contraste
  diretorioPaginas?: string;
  // Bloqueia font-size fixo em px para garantir escala proporcional com rem/em
  proibirFontSizePx?: boolean;
  // Trechos de caminho ignorados na checagem de font-size em px
  ignorarArquivosFontePx?: string[];
  // Simula regras normais sem override nos temas Dark e Alto Contraste (padrao: true)
  simularTodosOsTemas?: boolean;
  // Permite desativar a auditoria do modo Dark em portais que usam apenas Light + Alto Contraste (padrao: true)
  auditarDark?: boolean;
}

export interface ViolacaoEstatica {
  tipo:
    | "CONTRASTE_INSUFICIENTE"
    | "TEXTO_ESCURO_EM_FUNDO_ESCURO"
    | "VAZAMENTO_VARIAVEL_UNIVERSAL"
    | "TRANSLUCIDO_SEM_CONTRASTE"
    | "CSS_ORFAO_NAO_IMPORTADO"
    | "PAGINA_SEM_COBERTURA_TEMA"
    | "FONT_SIZE_FIXO_PX";
  arquivo: string;
  linha?: number;
  seletor?: string;
  tema?: TemaAuditado;
  simulado?: boolean;
  corFrente?: string;
  corFundo?: string;
  contraste?: number;
  minimo?: number;
  mensagem: string;
}

export interface ResultadoAuditoriaEstatica {
  aprovado: boolean;
  arquivosAnalisados: number;
  regrasAuditadas: number;
  tokensDescobertos: { normal: number; dark: number; altoContraste: number };
  violacoes: ViolacaoEstatica[];
}

interface RegraCssExtraida {
  seletor: string;
  corpo: string;
  linha: number;
}

// Tokens base oficiais do Tabler / Bootstrap para o modo Light
const TOKENS_BASE_TABLER_LIGHT: Record<string, string> = {
  "--tblr-body-bg": "#f6f8fb",
  "--tblr-bg-surface": "#ffffff",
  "--tblr-bg-surface-secondary": "#f8fafc",
  "--tblr-bg-surface-tertiary": "#f1f5f9",
  "--tblr-body-color": "#182433",
  "--tblr-secondary": "#667382",
  "--tblr-secondary-color": "#667382",
  "--tblr-tertiary-color": "#667382",
  "--tblr-muted": "#667382",
  "--tblr-border-color": "#dce1e7",
  "--tblr-primary": "#206bc4",
  "--tblr-primary-fg": "#ffffff",
  "--tblr-danger": "#d63939",
  "--tblr-success": "#2fb344",
  "--bs-body-bg": "#f6f8fb",
  "--bs-body-color": "#182433",
  "--bs-border-color": "#dce1e7",
};

// Tokens base oficiais do Tabler / Bootstrap para o modo Dark
const TOKENS_BASE_TABLER_DARK: Record<string, string> = {
  "--tblr-body-bg": "#151f2c",
  "--tblr-bg-surface": "#182433",
  "--tblr-bg-surface-secondary": "#1d273b",
  "--tblr-bg-surface-tertiary": "#243044",
  "--tblr-body-color": "#f8fafc",
  "--tblr-secondary": "#92a0b1",
  "--tblr-secondary-color": "#92a0b1",
  "--tblr-tertiary-color": "#92a0b1",
  "--tblr-muted": "#92a0b1",
  "--tblr-border-color": "#2c3c52",
  "--tblr-primary": "#206bc4",
  "--tblr-primary-fg": "#ffffff",
  "--tblr-danger": "#d63939",
  "--tblr-success": "#2fb344",
  "--bs-body-bg": "#151f2c",
  "--bs-body-color": "#f8fafc",
  "--bs-border-color": "#2c3c52",
};

const REGEX_TEMA_DARK = /(\[data-bs-theme="dark"\]|\[data-theme="dark"\]|\.dark-mode)/i;

// Recebe o CSS bruto e devolve o texto sem comentarios mantendo o numero original de linhas
function removerComentariosPreservandoLinhas(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, ""));
}

// Recebe um diretorio, extensoes validas e pastas ignoradas, devolvendo os caminhos ordenados dos arquivos encontrados
function listarArquivos(dir: string, extensoes: string[], ignorar: Set<string>): string[] {
  if (!fs.existsSync(dir)) return [];
  const resultados: string[] = [];

  for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignorar.has(entrada.name)) continue;
    const completo = path.join(dir, entrada.name);
    if (entrada.isDirectory()) {
      resultados.push(...listarArquivos(completo, extensoes, ignorar));
    } else if (extensoes.some((ext) => entrada.name.endsWith(ext))) {
      resultados.push(completo);
    }
  }
  return resultados.sort();
}

// Recebe o caminho e conteudo de um arquivo e devolve os blocos CSS com suas linhas iniciais
function extrairBlocosCss(arquivoAbs: string, conteudo: string): { css: string; linhaBase: number }[] {
  if (arquivoAbs.endsWith(".css")) {
    return [{ css: conteudo, linhaBase: 1 }];
  }

  const blocos: { css: string; linhaBase: number }[] = [];
  const regexStyle = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let match: RegExpExecArray | null;
  while ((match = regexStyle.exec(conteudo)) !== null) {
    const cssBloco = match[1];
    if (cssBloco === undefined) continue;
    const linhaBase = conteudo.slice(0, match.index).split("\n").length;
    blocos.push({ css: cssBloco, linhaBase });
  }
  return blocos;
}

// Recebe um texto CSS limpo e a linha inicial, devolvendo todas as regras folha mesmo dentro de @media ou blocos aninhados
function extrairRegrasCss(css: string, linhaBase: number): RegraCssExtraida[] {
  const regras: RegraCssExtraida[] = [];
  let i = 0;
  let linhaAtual = linhaBase;
  const tamanho = css.length;

  while (i < tamanho) {
    while (i < tamanho && /\s|;/.test(css[i]!)) {
      if (css[i] === "\n") linhaAtual++;
      i++;
    }
    if (i >= tamanho) break;

    const inicioSeletor = i;
    const linhaInicio = linhaAtual;

    while (i < tamanho && css[i] !== "{" && css[i] !== ";") {
      if (css[i] === "\n") linhaAtual++;
      i++;
    }
    if (i >= tamanho) break;

    if (css[i] === ";") {
      i++;
      continue;
    }

    const seletorBruto = css.slice(inicioSeletor, i).trim().replace(/\s+/g, " ");
    i++;

    const inicioCorpo = i;
    const linhaCorpo = linhaAtual;
    let profundidade = 1;

    while (i < tamanho && profundidade > 0) {
      if (css[i] === "{") profundidade++;
      else if (css[i] === "}") profundidade--;
      if (css[i] === "\n") linhaAtual++;
      i++;
    }

    const corpo = css.slice(inicioCorpo, i - 1);

    if (seletorBruto.startsWith("@")) {
      if (!/^@(keyframes|font-face|property)\b/i.test(seletorBruto)) {
        regras.push(...extrairRegrasCss(corpo, linhaCorpo));
      }
      continue;
    }

    if (corpo.includes("{")) {
      const propriedadesDiretas = corpo.replace(/[^{};]+\{[^{}]*\}/g, "");
      if (propriedadesDiretas.trim()) {
        regras.push({ seletor: seletorBruto, corpo: propriedadesDiretas, linha: linhaInicio });
      }
      const subRegras = extrairRegrasCss(corpo, linhaCorpo);
      for (const sub of subRegras) {
        const seletorCombinado = sub.seletor.includes("&")
          ? sub.seletor.replace(/&/g, seletorBruto)
          : `${seletorBruto} ${sub.seletor}`;
        regras.push({ seletor: seletorCombinado, corpo: sub.corpo, linha: sub.linha });
      }
      continue;
    }

    if (seletorBruto && corpo.trim()) {
      regras.push({ seletor: seletorBruto, corpo, linha: linhaInicio });
    }
  }

  return regras;
}

// Recebe o corpo de uma regra CSS e devolve um mapa chave-valor com as propriedades declaradas
function extrairPropriedades(corpo: string): Record<string, string> {
  const props: Record<string, string> = {};
  const declaracoes = corpo.split(";");

  for (const dec of declaracoes) {
    const idxDoisPontos = dec.indexOf(":");
    if (idxDoisPontos === -1) continue;
    const chave = dec.slice(0, idxDoisPontos).trim().toLowerCase();
    const valor = dec.slice(idxDoisPontos + 1).trim();
    if (chave && valor) {
      props[chave] = valor;
    }
  }
  return props;
}

// Recebe uma string de argumentos separados por virgula e devolve os itens respeitando parenteses aninhados
function dividirArgumentosCss(conteudo: string): string[] {
  const partes: string[] = [];
  let atual = "";
  let nivel = 0;

  for (let i = 0; i < conteudo.length; i++) {
    const ch = conteudo[i]!;
    if (ch === "(") nivel++;
    else if (ch === ")") nivel--;

    if (ch === "," && nivel === 0) {
      partes.push(atual.trim());
      atual = "";
    } else {
      atual += ch;
    }
  }
  if (atual.trim()) partes.push(atual.trim());
  return partes;
}

// Recebe uma expressao color-mix(in srgb, cor1 p1%, cor2 p2%) e devolve a cor resultante em rgba()
function resolverColorMix(expressao: string, tokens: Record<string, string>, profundidade: number): string | null {
  const interno = expressao.slice(expressao.indexOf("(") + 1, expressao.lastIndexOf(")")).trim();
  const partes = dividirArgumentosCss(interno);
  if (partes.length !== 3 || !/^in\s+srgb$/i.test(partes[0]!)) return null;

  const extrairCorEPeso = (trecho: string): { cor: CorRgba; peso: number | null } | null => {
    const matchPeso = /\s+([\d.]+)%$/.exec(trecho);
    const peso = matchPeso?.[1] ? parseFloat(matchPeso[1]) / 100 : null;
    const textoCor = matchPeso ? trecho.slice(0, matchPeso.index).trim() : trecho.trim();
    const resolvida = resolverValorCor(textoCor, tokens, profundidade + 1);
    const parsed = parsearCor(resolvida);
    if (!parsed) return null;
    return { cor: parsed, peso };
  };

  const c1 = extrairCorEPeso(partes[1]!);
  const c2 = extrairCorEPeso(partes[2]!);
  if (!c1 || !c2) return null;

  let p1 = c1.peso;
  let p2 = c2.peso;
  if (p1 === null && p2 === null) {
    p1 = 0.5;
    p2 = 0.5;
  } else if (p1 === null && p2 !== null) {
    p1 = 1 - p2;
  } else if (p1 !== null && p2 === null) {
    p2 = 1 - p1;
  }

  const soma = (p1 ?? 0) + (p2 ?? 0);
  if (soma <= 0) return null;
  const w1 = (p1 ?? 0) / soma;
  const w2 = (p2 ?? 0) / soma;

  const a = Number((c1.cor.a * w1 + c2.cor.a * w2).toFixed(3));
  if (a === 0) return "rgba(0, 0, 0, 0)";

  const r = Math.round((c1.cor.r * c1.cor.a * w1 + c2.cor.r * c2.cor.a * w2) / a);
  const g = Math.round((c1.cor.g * c1.cor.a * w1 + c2.cor.g * c2.cor.a * w2) / a);
  const b = Math.round((c1.cor.b * c1.cor.a * w1 + c2.cor.b * c2.cor.a * w2) / a);

  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

// Recebe um valor CSS e o mapa de tokens, devolvendo a cor resolvida ou null quando nao for estatica
function resolverValorCor(
  valorBruto: string | undefined,
  tokens: Record<string, string>,
  profundidade = 0
): string | null {
  if (!valorBruto || profundidade > 12) return null;
  const limpo = valorBruto.trim().replace(/\s*!important\s*$/, "");

  if (/gradient\(|url\(/i.test(limpo)) return null;

  if (/^color-mix\(/i.test(limpo) && limpo.endsWith(")")) {
    return resolverColorMix(limpo, tokens, profundidade);
  }

  if (/^var\(/i.test(limpo) && limpo.endsWith(")")) {
    const interno = limpo.slice(4, -1).trim();
    const [nome, ...restoFallback] = dividirArgumentosCss(interno);
    const fallback = restoFallback.join(", ").trim();

    if (nome && tokens[nome]) {
      return resolverValorCor(tokens[nome], tokens, profundidade + 1);
    }
    if (fallback) {
      return resolverValorCor(fallback, tokens, profundidade + 1);
    }
    return null;
  }

  return parsearCor(limpo) ? limpo : null;
}

// Recebe um seletor completo e devolve os seletores individuais sem prefixo de tema (para detectar overrides)
function normalizarSeletoresSemTema(seletor: string): string[] {
  return seletor
    .split(",")
    .map((parte) =>
      parte
        .replace(/html\[[^\]]+\]\s*/gi, "")
        .replace(/:root\[[^\]]+\]\s*/gi, "")
        .replace(/\[data-(?:bs-)?theme="[^"]+"\]\s*/gi, "")
        .replace(/\.dark-mode\s*/gi, "")
        .replace(/:deep\(([^)]+)\)/gi, "$1")
        .trim()
    )
    .filter(Boolean);
}

// Recebe o valor textual de font-size e devolve o equivalente numerico em pixels
function parsearTamanhoFontePx(valor: string | undefined): number {
  if (!valor) return 16;
  const limpo = valor.trim().toLowerCase().replace(/\s*!important\s*$/, "");
  const px = /^([\d.]+)px$/.exec(limpo);
  if (px?.[1]) return parseFloat(px[1]);
  const rem = /^([\d.]+)rem$/.exec(limpo);
  if (rem?.[1]) return parseFloat(rem[1]) * 16;
  const pt = /^([\d.]+)pt$/.exec(limpo);
  if (pt?.[1]) return parseFloat(pt[1]) * 1.333;
  return 16;
}

// Recebe o valor textual de font-weight e devolve o peso numerico correspondente
function parsearPesoFonte(valor: string | undefined): number {
  if (!valor) return 400;
  const limpo = valor.trim().toLowerCase().replace(/\s*!important\s*$/, "");
  if (limpo === "bold" || limpo === "bolder") return 700;
  const num = parseInt(limpo, 10);
  return Number.isFinite(num) ? num : 400;
}

// Recebe a raiz do projeto e uma entrada opcional, devolvendo o caminho absoluto do arquivo inicial da aplicacao
function detectarEntrada(raiz: string, entradaExplicita?: string): string | null {
  if (entradaExplicita) {
    const p = path.resolve(raiz, entradaExplicita);
    return fs.existsSync(p) ? p : null;
  }
  for (const candidato of ["src/main.ts", "src/main.js", "src/index.ts", "src/index.tsx", "src/main.tsx"]) {
    const p = path.join(raiz, candidato);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

// Recebe a raiz e o arquivo de entrada, devolvendo o conjunto de arquivos CSS importados na arvore
function rastrearCssImportados(raiz: string, entradaAbs: string): Set<string> {
  const visitados = new Set<string>();
  const fila: string[] = [];
  const conteudo = fs.readFileSync(entradaAbs, "utf-8");
  const dirEntrada = path.dirname(entradaAbs);

  const regexImport = /import\s+["']([^"']+\.css)["']/g;
  let m: RegExpExecArray | null;
  while ((m = regexImport.exec(conteudo)) !== null) {
    const alvo = m[1];
    if (!alvo) continue;
    if (alvo.startsWith("@/")) {
      fila.push(path.join(raiz, "src", alvo.slice(2)));
    } else if (alvo.startsWith(".")) {
      fila.push(path.resolve(dirEntrada, alvo));
    }
  }

  while (fila.length > 0) {
    const proximo = fila.shift();
    if (!proximo) continue;
    const atual = path.resolve(proximo);
    if (visitados.has(atual) || !fs.existsSync(atual)) continue;
    visitados.add(atual);

    const css = removerComentariosPreservandoLinhas(fs.readFileSync(atual, "utf-8"));
    const regexCss = /@import\s+(?:url\()?["']([^"']+\.css)["']\)?\s*;/g;
    let cm: RegExpExecArray | null;
    while ((cm = regexCss.exec(css)) !== null) {
      const alvoCss = cm[1];
      if (alvoCss && alvoCss.startsWith(".")) {
        fila.push(path.resolve(path.dirname(atual), alvoCss));
      }
    }
  }
  return visitados;
}

// Executa a auditoria estatica agnostica validando Light, Dark (Tabler) e Alto Contraste
export function auditarProjetoEstatico(opcoes: OpcoesAuditoriaEstatica): ResultadoAuditoriaEstatica {
  const raiz = path.resolve(opcoes.raiz);
  const dirFonte = path.join(raiz, opcoes.diretorioFonte ?? "src");
  const nivel = opcoes.nivel ?? "AA";
  const extensoes = opcoes.extensoes ?? [".css", ".vue", ".html"];
  const ignorar = new Set(opcoes.ignorarPastas ?? ["node_modules", "dist", "build", ".git", "coverage"]);
  const arquivosIgnoradosPx = opcoes.ignorarArquivosFontePx ?? [];
  const simularTodosOsTemas = opcoes.simularTodosOsTemas ?? true;
  const auditarDark = opcoes.auditarDark ?? true;

  const arquivos = listarArquivos(dirFonte, extensoes, ignorar);
  const violacoes: ViolacaoEstatica[] = [];

  // Mapas de variaveis CSS descobertas por tema
  const tokensNormal: Record<string, string> = { ...TOKENS_BASE_TABLER_LIGHT };
  const tokensDark: Record<string, string> = { ...TOKENS_BASE_TABLER_DARK };
  const tokensAltoContraste: Record<string, string> = {};

  // Conjuntos de seletores que ja possuem override explicito em Dark ou Alto Contraste
  const seletoresComOverrideDark = new Set<string>();
  const seletoresComOverrideAc = new Set<string>();

  const regexTemaAc = opcoes.seletorAltoContraste
    ? new RegExp(opcoes.seletorAltoContraste.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    : /(data-acessibilidade-contraste="alto"|high-contrast|forced-colors|prefers-contrast)/i;

  // Passo 1: Coletar tokens CSS e mapear overrides explicitos por tema
  for (const arq of arquivos) {
    const conteudo = fs.readFileSync(arq, "utf-8");
    for (const bloco of extrairBlocosCss(arq, conteudo)) {
      const limpo = removerComentariosPreservandoLinhas(bloco.css);
      const regras = extrairRegrasCss(limpo, bloco.linhaBase);

      for (const regra of regras) {
        const props = extrairPropriedades(regra.corpo);
        const ehAc = regexTemaAc.test(regra.seletor);
        const ehDark = !ehAc && REGEX_TEMA_DARK.test(regra.seletor);
        const alteraCor = Boolean(props["color"] || props["background-color"] || props["background"]);

        if (ehAc && alteraCor) {
          for (const sel of normalizarSeletoresSemTema(regra.seletor)) {
            seletoresComOverrideAc.add(sel);
          }
        } else if (ehDark && alteraCor) {
          for (const sel of normalizarSeletoresSemTema(regra.seletor)) {
            seletoresComOverrideDark.add(sel);
          }
        }

        for (const [k, v] of Object.entries(props)) {
          if (!k.startsWith("--")) continue;
          if (ehAc) {
            tokensAltoContraste[k] = v;
          } else if (ehDark) {
            tokensDark[k] = v;
          } else if (
            regra.seletor.includes(":root") ||
            regra.seletor.includes("body") ||
            regra.seletor.includes("html")
          ) {
            tokensNormal[k] = v;
          }
        }
      }
    }
  }

  const tokensDarkMesclados = { ...tokensNormal, ...tokensDark };
  const tokensAcMesclados = { ...tokensNormal, ...tokensAltoContraste };

  const fundoBaseLight =
    resolverValorCor(tokensNormal["--tblr-bg-surface"] || tokensNormal["--bg-primary"] || "#ffffff", tokensNormal) ||
    "#ffffff";

  const fundoBaseDark =
    resolverValorCor(
      tokensDarkMesclados["--tblr-bg-surface"] || tokensDarkMesclados["--bg-primary"] || "#182433",
      tokensDarkMesclados
    ) || "#182433";

  const fundoBaseAc =
    resolverValorCor(
      tokensAcMesclados["--sistec-ac-bg-pagina"] ||
        tokensAcMesclados["--ac-bg-pagina"] ||
        tokensAcMesclados["--tblr-body-bg"] ||
        tokensAcMesclados["--bs-body-bg"] ||
        "#000000",
      tokensAcMesclados
    ) || "#000000";

  // Passo 2: Auditar todas as regras CSS extraidas nos temas aplicaveis
  let regrasAuditadas = 0;

  for (const arq of arquivos) {
    const rel = path.relative(raiz, arq).replace(/\\/g, "/");
    const conteudo = fs.readFileSync(arq, "utf-8");
    const arquivoIgnoradoPx = arquivosIgnoradosPx.some((trecho) => rel.includes(trecho));

    for (const bloco of extrairBlocosCss(arq, conteudo)) {
      const limpo = removerComentariosPreservandoLinhas(bloco.css);
      const regras = extrairRegrasCss(limpo, bloco.linhaBase);

      for (const regra of regras) {
        const props = extrairPropriedades(regra.corpo);

        // 2a. Vazamento universal de variaveis CSS
        if (/^\*$/.test(regra.seletor) && Object.keys(props).some((k) => k.startsWith("--"))) {
          violacoes.push({
            tipo: "VAZAMENTO_VARIAVEL_UNIVERSAL",
            arquivo: rel,
            linha: regra.linha,
            seletor: regra.seletor,
            mensagem: "Seletor universal `* { --... }` sobrescreve variaveis herdadas nos filhos e quebra temas.",
          });
        }

        // 2b. Checagem opcional de font-size fixo em px (WCAG 1.4.4)
        const fontSizeBruto = props["font-size"];
        if (opcoes.proibirFontSizePx && fontSizeBruto && !arquivoIgnoradoPx) {
          const ehBaseRaiz = /^(html|:root)\b/i.test(regra.seletor);
          const possuiImportant = /!important\s*$/i.test(fontSizeBruto);
          const valorLimpo = fontSizeBruto.trim().toLowerCase().replace(/\s*!important\s*$/, "");
          const matchPx = /^([\d.]+)px$/.exec(valorLimpo);

          if (!ehBaseRaiz && matchPx?.[1]) {
            const valorPx = parseFloat(matchPx[1]);
            const valorRem = Number((valorPx / 16).toFixed(4));
            const sugestao = `${valorRem}rem${possuiImportant ? " !important" : ""}`;

            violacoes.push({
              tipo: "FONT_SIZE_FIXO_PX",
              arquivo: rel,
              linha: regra.linha,
              seletor: regra.seletor,
              mensagem: `Uso de font-size fixo "${fontSizeBruto}" em "${regra.seletor.slice(0, 80)}". Sugestao: "${sugestao}" (base 16px).`,
            });
          }
        }

        // Ignora pseudo-elementos decorativos para auditoria de contraste
        if (/::(before|after|placeholder|scrollbar)/i.test(regra.seletor)) continue;

        const ehAc = regexTemaAc.test(regra.seletor);
        const ehDark = !ehAc && REGEX_TEMA_DARK.test(regra.seletor);

        const tamanhoPx = parsearTamanhoFontePx(props["font-size"]);
        const peso = parsearPesoFonte(props["font-weight"]);

        // Define quais cenarios de tema esta regra precisa validar
        const cenarios: Array<{
          tema: TemaAuditado;
          simulado: boolean;
          tokens: Record<string, string>;
          base: string;
          nivelWcag: "AA" | "AAA";
          verificarSemFundo: boolean;
        }> = [];

        if (ehAc) {
          cenarios.push({
            tema: "alto-contraste",
            simulado: false,
            tokens: tokensAcMesclados,
            base: fundoBaseAc,
            nivelWcag: nivel,
            verificarSemFundo: true,
          });
        } else if (ehDark) {
          if (auditarDark) {
            cenarios.push({
              tema: "dark",
              simulado: false,
              tokens: tokensDarkMesclados,
              base: fundoBaseDark,
              nivelWcag: "AA",
              verificarSemFundo: false,
            });
          }
        } else {
          // Regra normal: audita em Light e, se nao houver override, simula em Dark e Alto Contraste
          cenarios.push({
            tema: "light",
            simulado: false,
            tokens: tokensNormal,
            base: fundoBaseLight,
            nivelWcag: "AA",
            verificarSemFundo: false,
          });

          if (simularTodosOsTemas) {
            const seletoresBase = normalizarSeletoresSemTema(regra.seletor);
            const temOverrideDark = seletoresBase.every((s) => seletoresComOverrideDark.has(s));
            const temOverrideAc = seletoresBase.every((s) => seletoresComOverrideAc.has(s));

            if (!temOverrideDark && auditarDark) {
              cenarios.push({
                tema: "dark",
                simulado: true,
                tokens: tokensDarkMesclados,
                base: fundoBaseDark,
                nivelWcag: "AA",
                verificarSemFundo: false,
              });
            }

            if (!temOverrideAc) {
              cenarios.push({
                tema: "alto-contraste",
                simulado: true,
                tokens: tokensAcMesclados,
                base: fundoBaseAc,
                nivelWcag: nivel,
                verificarSemFundo: false,
              });
            }
          }
        }

        for (const cenario of cenarios) {
          const corTexto = resolverValorCor(props["color"], cenario.tokens);
          const corFundo = resolverValorCor(props["background-color"] || props["background"], cenario.tokens);
          const minimo = obterMinimoWcag(cenario.nivelWcag, tamanhoPx, peso);

          if (corTexto && corFundo) {
            const bgParsed = parsearCor(corFundo);
            const ehTranslucido = Boolean(bgParsed && bgParsed.a < 0.9);
            regrasAuditadas += 1;

            // No modo Light, elementos com fundo transparente/translúcido podem estar sobre headers ou banners escuros
            const razao =
              ehTranslucido && cenario.tema === "light"
                ? Math.max(
                    calcularContraste(corTexto, corFundo, cenario.base) ?? 0,
                    calcularContraste(corTexto, corFundo, "#0f172a") ?? 0
                  )
                : calcularContraste(corTexto, corFundo, cenario.base);

            if (razao !== null && razao < minimo) {
              violacoes.push({
                tipo: ehTranslucido ? "TRANSLUCIDO_SEM_CONTRASTE" : "CONTRASTE_INSUFICIENTE",
                arquivo: rel,
                linha: regra.linha,
                seletor: regra.seletor,
                tema: cenario.tema,
                simulado: cenario.simulado,
                corFrente: corTexto,
                corFundo,
                contraste: razao,
                minimo,
                mensagem: `Contraste ${razao}:1 (min ${minimo}:1) para ${corTexto} sobre ${corFundo} em "${regra.seletor.slice(0, 80)}".`,
              });
            }
          } else if (cenario.verificarSemFundo && corTexto && !corFundo && !regra.seletor.includes(" *")) {
            const fgParsed = parsearCor(corTexto);
            const hexFg = fgParsed ? formatarHex(fgParsed) : corTexto;
            const razao = calcularContraste(corTexto, cenario.base, cenario.base);
            if (razao !== null && razao < minimo && hexFg !== "#000000") {
              regrasAuditadas += 1;
              violacoes.push({
                tipo: "TEXTO_ESCURO_EM_FUNDO_ESCURO",
                arquivo: rel,
                linha: regra.linha,
                seletor: regra.seletor,
                tema: cenario.tema,
                simulado: cenario.simulado,
                corFrente: hexFg,
                corFundo: cenario.base,
                contraste: razao,
                minimo,
                mensagem: `Texto ${hexFg} sem fundo explicito sobre fundo escuro (${cenario.base}) gera ${razao}:1 em "${regra.seletor.slice(0, 80)}".`,
              });
            }
          }
        }
      }
    }
  }

  // Passo 3: Verificar CSS orfao
  const entradaAbs = detectarEntrada(raiz, opcoes.arquivoEntrada);
  if (entradaAbs) {
    const importados = rastrearCssImportados(raiz, entradaAbs);
    for (const arq of arquivos) {
      if (!arq.endsWith(".css")) continue;
      const conteudo = fs.readFileSync(arq, "utf-8");
      if (regexTemaAc.test(conteudo) && !importados.has(path.resolve(arq))) {
        violacoes.push({
          tipo: "CSS_ORFAO_NAO_IMPORTADO",
          arquivo: path.relative(raiz, arq).replace(/\\/g, "/"),
          mensagem: "Arquivo CSS contem regras de tema/alto contraste mas nao esta importado na cadeia de entrada da aplicacao.",
        });
      }
    }
  }

  // Passo 4: Verificar cobertura de paginas no CSS de tema (opcional)
  if (opcoes.diretorioPaginas) {
    const pastaPaginas = path.resolve(raiz, opcoes.diretorioPaginas);
    const paginas = listarArquivos(pastaPaginas, [".vue", ".tsx", ".jsx"], ignorar);
    const todoCss = arquivos
      .filter((a) => a.endsWith(".css"))
      .map((a) => fs.readFileSync(a, "utf-8"))
      .join("\n");

    for (const pag of paginas) {
      const conteudo = fs.readFileSync(pag, "utf-8");
      const matchClasse = /<(?:div|main|section)[^>]*class(?:Name)?="([^"]+)"/.exec(conteudo);
      const atributoClasse = matchClasse?.[1];
      if (!atributoClasse) continue;
      const classeRaiz = atributoClasse.trim().split(/\s+/)[0];
      if (classeRaiz && !todoCss.includes(`.${classeRaiz}`)) {
        violacoes.push({
          tipo: "PAGINA_SEM_COBERTURA_TEMA",
          arquivo: path.relative(raiz, pag).replace(/\\/g, "/"),
          mensagem: `Pagina com classe raiz ".${classeRaiz}" nao possui referencia nos estilos globais de tema/alto contraste.`,
        });
      }
    }
  }

  return {
    aprovado: violacoes.length === 0,
    arquivosAnalisados: arquivos.length,
    regrasAuditadas,
    tokensDescobertos: {
      normal: Object.keys(tokensNormal).length,
      dark: Object.keys(tokensDark).length,
      altoContraste: Object.keys(tokensAltoContraste).length,
    },
    violacoes,
  };
}