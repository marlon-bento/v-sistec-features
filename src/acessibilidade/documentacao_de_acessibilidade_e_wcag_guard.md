# Acessibilidade e `wcag-guard` — Guia Direto ao Ponto

Este módulo entrega duas camadas completas para qualquer aplicação:
1. **Experiência pronta para o usuário:** controle de tamanho de fonte (`rem`), modo Alto Contraste certificado em **WCAG AAA (>= 7:1)**, escala de cinza, destaque de links e VLibras.
2. **Blindagem automática (`wcag-guard`):** audita todo o projeto em **3 temas simultâneos (Light, Dark/Tabler e Alto Contraste)** no Vitest/CI e monitora o DOM real em tempo real no navegador.

---

## 1. Como ativar no seu app (3 passos)

### Passo 1: Registre o plugin no `main.ts`
Faça isso para a biblioteca restaurar automaticamente as preferências salvas no `localStorage` e injetar os tokens de alto contraste antes da tela renderizar.

```ts
import { createApp } from "vue";
import App from "./App.vue";
import { SistecPlugin } from "v-sistec-features";
import "v-sistec-features/style.css";

const app = createApp(App);
app.use(SistecPlugin);
app.mount("#app");
```

### Passo 2: Adicione os widgets no `App.vue`
Faça isso para exibir os botões flutuantes de acessibilidade e VLibras em todas as rotas.

```vue
<template>
  <RouterView/>
  <WidgetAcessibilidade posicao="esquerda"/>
  <WidgetVLibras/>
</template>

<script setup lang="ts">
import { WidgetAcessibilidade, WidgetVLibras } from "v-sistec-features";
</script>
```

### Passo 3: Ligue o `wcag-guard` no Vitest e no Dev
Faça isso para impedir que qualquer tela nova quebre contraste, trave o zoom de fonte ou quebre o Modo Escuro / Alto Contraste sem ninguém notar.

**No Vitest (`src/tests/acessibilidade.spec.ts`):**
```ts
import { registrarSuiteWcag } from "v-sistec-features/acessibilidade/vitest";

registrarSuiteWcag({
  raiz: process.cwd(),
  nivel: "AAA",
  proibirFontSizePx: true,
});
```

**No navegador em desenvolvimento (`src/main.ts`):**
```ts
import { ativarMonitorWcagDev } from "v-sistec-features/acessibilidade/dom";

if (import.meta.env.DEV) {
  ativarMonitorWcagDev({ nivel: "AA" });
}
```

---

## 2. O que o `wcag-guard` valida automaticamente

### Motor 1 — Auditoria Estática Multi-Tema (Vitest / CI)
Sem abrir navegador e sem dependências externas, ele lê todos os `.css`, `.vue` e `.html` e:
* **Simula os 3 temas automaticamente:** mesmo que você escreva uma regra CSS comum (sem `[data-bs-theme="dark"]` ou `[data-acessibilidade-contraste="alto"]`), o motor injeta os tokens oficiais do **Tabler Light**, **Tabler Dark** e **Alto Contraste (`--sistec-ac-*`)** e valida se a regra continua legível nos 3 cenários.
* **Resolve CSS moderno:** entende blocos `@media`, `@supports`, `@layer`, CSS aninhado, `var(--a, var(--b))`, `rgba()` com composição alpha real e `color-mix(in srgb, ...)`.
* **Bloqueia erros estruturais:** pega `font-size` fixo em `px` (WCAG 1.4.4), vazamento de variáveis em `* { --... }` e arquivos CSS de tema órfãos não importados.
* **Diagnóstico guiado no terminal:** cada falha mostra exatamente o arquivo, linha, seletor, **Tema afetado**, contraste medido, **Motivo** e **Solução**.

### Motor 2 — Monitor em Tempo Real no DOM (Navegador / Dev)
* Percorre a árvore renderizada subindo todos os pais (`background-color`, gradientes e `opacity`) para calcular o contraste real do texto (`WCAG 1.4.3 / 1.4.6`).
* Valida bordas e fundos de campos de formulário (`input`, `select`, `textarea`, `switch`) exigindo contraste mínimo `3:1` (`WCAG 1.4.11`).
* Destaca qualquer elemento reprovado com borda vermelha tracejada na tela e log clicável no Console.

---

## 3. Como funcionam as cores (Tabler vs. Sistec)

* **Modo Claro e Escuro:** use os tokens do Tabler (`--tblr-*`) ou os tokens internos (`--bg-primary`, `--text-primary`).
* **Modo Alto Contraste:** ao ativar `html[data-acessibilidade-contraste="alto"]`, os tokens `--sistec-ac-*` (todos >= 7:1, WCAG AAA) sobrescrevem automaticamente `--tblr-*`, `--bs-*` e `--bg-*`.

**Para customizar cores no Alto Contraste na sua aplicação:**
Importe seu CSS **depois** de `v-sistec-features/style.css` e sobrescreva apenas os tokens desejados:
```css
html[data-acessibilidade-contraste="alto"] {
  --sistec-ac-link: #38bdf8;
  --sistec-ac-foco: #fbbf24;
}
```

---

## 4. Regras práticas: faça isso porque acontece aquilo

1. **Use `rem` em `font-size`, nunca `px`.**
   *Por quê:* o zoom de fonte altera o `font-size` da tag `<html>`. Em `rem`, tudo cresce junto; em `px`, o texto ignora o usuário (viola WCAG 1.4.4).
2. **Não escureça cores com `color-mix(..., black)` em regras compartilhadas.**
   *Por quê:* melhora no fundo claro, mas derruba o contraste no Modo Escuro (`#182433`). Se precisar ajustar o claro, crie um override `[data-bs-theme="dark"]` com cor clara (`var(--tblr-body-color)`).
3. **Atenção ao usar `--tblr-primary` ou `--color-brand` como `background`.**
   *Por quê:* no Alto Contraste, essas variáveis viram `#ffffff`. Se o texto estiver fixo como `white`, fica branco no branco (`1:1`). Use `color: var(--tblr-primary-fg)` / `var(--text-inverse)` ou crie override de Alto Contraste.
4. **Não use `rgba()` translúcido com opacidade baixa em botões/badges.**
   *Por quê:* ao compor com o fundo da página, o contraste cai abaixo de `4.5:1`. Use opacidade `>= 0.75` no modo normal e cores sólidas (`--sistec-ac-bg-elevado`) no Alto Contraste.
5. **Nunca declare variáveis CSS em `* { --... }`.**
   *Por quê:* quebra a herança de temas vindos da tag `<html>`. Declare sempre em `:root` ou na classe do componente.
6. **Coloque fundo branco em logos escuros no Alto Contraste.**
   *Por quê:* o fundo da página vira `#000000` e logos escuros somem sem um container claro (`background: #ffffff; padding: 6px; border-radius: 8px;`).

---

## 5. Deu erro no `wcag-guard`? Guia rápido

| Tema / Erro exibido | O que aconteceu | Como resolver |
| :--- | :--- | :--- |
| **Tema: Modo Escuro (Dark / Tabler)** | A regra funcionou no claro, mas ficou escura demais sobre `#182433`. | Crie override `[data-bs-theme="dark"]` usando `var(--tblr-body-color)` ou uma cor mais clara. |
| **Tema: Alto Contraste (WCAG AAA)** | A regra não tinha override e herdou `--tblr-primary: #ffffff` ou ficou abaixo de `7:1`. | Adicione `html[data-acessibilidade-contraste="alto"]` com tokens `--sistec-ac-*`. |
| **Tema: Modo Claro (Light)** | O par `color` + `background` (ou `rgba` translúcido) deu menos que `4.5:1`. | Aumente a opacidade do fundo (ex.: `0.75+`) ou ajuste o tom do texto. |
| **`FONT_SIZE_FIXO_PX`** | Existe `font-size` fixo em `px`. | Troque pelo valor em `rem` sugerido no próprio erro do terminal. |
| **`VAZAMENTO_VARIAVEL_UNIVERSAL`** | Existe `* { --var: ... }` no CSS. | Mova a variável para `:root` ou para a classe do componente. |
| **`CSS_ORFAO_NAO_IMPORTADO`** | Arquivo `.css` com regras de tema não está importado no `main.ts`. | Importe o arquivo ou remova se não for usado. |
| **`[WCAG 1.4.11]` no Console** | Input, select ou switch quase invisível contra o fundo (`< 3:1`). | Aplique `border: 1.5px solid var(--sistec-ac-borda-forte)`. |