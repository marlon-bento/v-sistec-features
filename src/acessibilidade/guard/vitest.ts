/*
========
Integracao plug-and-play do wcag-guard para suites Vitest.
Exibe cada violacao agrupada por arquivo com o tema afetado, o motivo exato
da falha de contraste e a sugestao pratica de correcao.
========
*/

import { describe, it, expect } from "vitest";
import {
  auditarProjetoEstatico,
  type OpcoesAuditoriaEstatica,
  type TemaAuditado,
  type ViolacaoEstatica,
} from "./auditor-estatico";

// Recebe o identificador do tema e devolve o nome descritivo para leitura humana
function formatarNomeTema(tema?: TemaAuditado): string {
  if (tema === "alto-contraste") return "Alto Contraste (WCAG AAA)";
  if (tema === "dark") return "Modo Escuro (Dark / Tabler)";
  return "Modo Claro (Light)";
}

// Recebe uma violacao de contraste e devolve a explicacao clara do motivo e da solucao
function explicarFalhaContraste(v: ViolacaoEstatica): string[] {
  const linhas: string[] = [];

  linhas.push(`Tema:      ${formatarNomeTema(v.tema)}`);

  if (v.contraste !== undefined && v.minimo !== undefined) {
    const nivelTexto = v.tema === "alto-contraste" && v.minimo >= 7 ? "WCAG AAA" : "WCAG AA";
    linhas.push(`Contraste: ${v.contraste}:1 (minimo exigido: ${v.minimo}:1 - ${nivelTexto})`);
  }

  if (v.corFrente && v.corFundo) {
    linhas.push(`Cores:     ${v.corFrente} sobre ${v.corFundo}`);
  }

  // Explica o porquê da falha de acordo com o tipo e o tema
  if (v.tipo === "TEXTO_ESCURO_EM_FUNDO_ESCURO") {
    linhas.push(
      "Motivo:    Texto escuro sem background definido na regra; herda o fundo preto (#000000) do Alto Contraste."
    );
    linhas.push(
      "Solucao:   Use color: var(--sistec-ac-texto) ou defina um fundo claro explicito (ex.: var(--sistec-ac-btn-primario-bg))."
    );
  } else if (v.tema === "alto-contraste") {
    if (v.simulado) {
      linhas.push(
        "Motivo:    Esta regra nao tem override de Alto Contraste e quebrou ao herdar os tokens --tblr-* / --sistec-ac-* (ex.: --tblr-primary vira #ffffff)."
      );
      linhas.push(
        "Solucao:   Adicione html[data-acessibilidade-contraste=\"alto\"] cobrindo este seletor com tokens --sistec-ac-*."
      );
    } else {
      linhas.push(
        "Motivo:    A regra explicita de Alto Contraste nao atingiu o contraste minimo exigido."
      );
      linhas.push(
        "Solucao:   Substitua as cores por tokens certificados (--sistec-ac-texto, --sistec-ac-link, --sistec-ac-foco ou --sistec-ac-btn-primario-*)."
      );
    }
  } else if (v.tema === "dark") {
    if (v.simulado) {
      linhas.push(
        "Motivo:    Falhou apenas no Modo Escuro. Esta regra nao tem override [data-bs-theme=\"dark\"] e a cor ficou escura demais sobre o fundo escuro (#182433)."
      );
      linhas.push(
        "Solucao:   Evite escurecer cores com color-mix(..., black) em regras compartilhadas ou crie um override [data-bs-theme=\"dark\"]."
      );
    } else {
      linhas.push(
        "Motivo:    A regra explicita de Modo Escuro esta com contraste insuficiente."
      );
      linhas.push(
        "Solucao:   Clareie a cor do texto/icone ou use var(--tblr-body-color) / var(--tblr-link-color)."
      );
    }
  } else if (v.tipo === "TRANSLUCIDO_SEM_CONTRASTE") {
    linhas.push(
      "Motivo:    Fundo semitransparente (rgba / color-mix) deixou o texto/icone apagado ao compor com o fundo."
    );
    linhas.push(
      "Solucao:   Aumente a opacidade do fundo (ex.: 0.85+) ou use cor solida com contraste >= 4.5:1."
    );
  } else {
    linhas.push(
      "Motivo:    Combinacao de cor de texto e fundo abaixo do minimo exigido no Modo Claro."
    );
    linhas.push(
      "Solucao:   Escureca a cor do texto ou clareie o fundo usando os tokens do Tabler (--tblr-*)."
    );
  }

  return linhas;
}

// Recebe uma violacao e devolve uma lista de linhas curtas com o diagnostico
function detalharViolacao(v: ViolacaoEstatica): string[] {
  if (v.tipo === "FONT_SIZE_FIXO_PX") {
    const match = /"([^"]+)"[\s\S]*?Sugestao:\s*"([^"]+)"/.exec(v.mensagem);
    const conversao = match?.[1] && match[2] ? `${match[1]} -> ${match[2]}` : v.mensagem;
    return [
      `Alteracao: ${conversao}`,
      "Motivo:    Font-size fixo em px impede o zoom proporcional quando o usuario aumenta a fonte (WCAG 1.4.4).",
    ];
  }

  if (
    v.tipo === "CONTRASTE_INSUFICIENTE" ||
    v.tipo === "TEXTO_ESCURO_EM_FUNDO_ESCURO" ||
    v.tipo === "TRANSLUCIDO_SEM_CONTRASTE"
  ) {
    return explicarFalhaContraste(v);
  }

  return [v.mensagem];
}

// Recebe o titulo e a lista de violacoes, devolvendo o relatorio agrupado por arquivo
function formatarViolacoes(titulo: string, lista: ViolacaoEstatica[]): string {
  const porArquivo = new Map<string, ViolacaoEstatica[]>();

  for (const item of lista) {
    const grupo = porArquivo.get(item.arquivo) ?? [];
    grupo.push(item);
    porArquivo.set(item.arquivo, grupo);
  }

  const blocos: string[] = [];

  for (const [arquivo, itens] of porArquivo.entries()) {
    const blocosItens = itens.map((v) => {
      const cabecalhoLinha = v.linha ? `linha ${v.linha}` : "arquivo";
      const cabecalhoSeletor = v.seletor ? ` | ${v.seletor}` : "";
      const linhasDetalhe = detalharViolacao(v).map((l) => `      ${l}`);
      return [`    • ${cabecalhoLinha}${cabecalhoSeletor}`, ...linhasDetalhe].join("\n");
    });

    blocos.push(`  ${arquivo} (${itens.length})\n${blocosItens.join("\n\n")}`);
  }

  return `\n[wcag-guard] ${titulo} (${lista.length} em ${porArquivo.size} arquivo(s)):\n\n${blocos.join("\n\n")}\n`;
}

// Registra uma suite Vitest completa e agnostica de acessibilidade WCAG para o projeto
export function registrarSuiteWcag(opcoes: OpcoesAuditoriaEstatica) {
  describe("wcag-guard — Auditoria Automática de Acessibilidade WCAG 2.1", () => {
    const resultado = auditarProjetoEstatico(opcoes);

    it("não possui violações de contraste (cores opacas e composição rgba)", () => {
      const falhas = resultado.violacoes.filter(
        (v) =>
          v.tipo === "CONTRASTE_INSUFICIENTE" ||
          v.tipo === "TEXTO_ESCURO_EM_FUNDO_ESCURO" ||
          v.tipo === "TRANSLUCIDO_SEM_CONTRASTE"
      );
      if (falhas.length > 0) {
        expect.fail(formatarViolacoes("Falhas de contraste WCAG detectadas", falhas));
      }
    });

    it("não possui vazamentos universais de variáveis CSS nem folhas de tema órfãs", () => {
      const falhas = resultado.violacoes.filter(
        (v) => v.tipo === "VAZAMENTO_VARIAVEL_UNIVERSAL" || v.tipo === "CSS_ORFAO_NAO_IMPORTADO"
      );
      if (falhas.length > 0) {
        expect.fail(formatarViolacoes("Problemas estruturais de CSS detectados", falhas));
      }
    });

    if (opcoes.proibirFontSizePx) {
      it("usa unidades escaláveis (rem/em) em vez de font-size fixo em px", () => {
        const falhas = resultado.violacoes.filter((v) => v.tipo === "FONT_SIZE_FIXO_PX");
        if (falhas.length > 0) {
          expect.fail(formatarViolacoes("Font-size fixo em px detectado (use rem ou em)", falhas));
        }
      });
    }

    if (opcoes.diretorioPaginas) {
      it(`garante cobertura de tema em todas as páginas de ${opcoes.diretorioPaginas}`, () => {
        const falhas = resultado.violacoes.filter((v) => v.tipo === "PAGINA_SEM_COBERTURA_TEMA");
        if (falhas.length > 0) {
          expect.fail(formatarViolacoes("Páginas sem cobertura de tema detectadas", falhas));
        }
      });
    }
  });
}