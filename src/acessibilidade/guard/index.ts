/*
========
Ponto de entrada público da biblioteca wcag-guard.
========
*/

export {
  parsearCor,
  comporSobreFundo,
  formatarHex,
  luminanciaRelativa,
  calcularContraste,
  obterMinimoWcag,
  type CorRgba,
} from "./cor";

export {
  auditarProjetoEstatico,
  type OpcoesAuditoriaEstatica,
  type ViolacaoEstatica,
  type ResultadoAuditoriaEstatica,
} from "./auditor-estatico";

export {
  auditarDomWcag,
  resolverFundoEfetivoDom,
  ativarMonitorWcagDev,
  type OpcoesAuditoriaDom,
  type ViolacaoDomWcag,
} from "./auditor-dom";
