import { registrarSuiteWcag } from "./vitest";

registrarSuiteWcag({
  raiz: ".",
  diretorioFonte: "src",
  nivel: "AAA",
  arquivoEntrada: "src/core/plugin.ts",
  proibirFontSizePx: true,
  ignorarArquivosFontePx: ["WidgetAcessibilidade.vue"],
});