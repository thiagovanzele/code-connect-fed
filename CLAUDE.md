# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Regras do projeto

- **Testes não são necessários, nunca.** Não crie arquivos `.spec.ts`, não rode `ng test` e gere código com `--skip-tests`.
- **Componentização máxima.** Componentes devem ser genéricos e reutilizáveis.
- **Vertical slice.** A aplicação é organizada por funcionalidade, não por tipo de arquivo.
- **Dúvidas de implementação:** se a resposta está no código, leia o código e siga o que ele já faz. Caso contrário, pergunte ao usuário, sempre junto com a sua recomendação.

## Git

Trabalhe sempre direto na `main`: não crie branches nem abra pull requests.

Commits seguem [Conventional Commits](https://www.conventionalcommits.org/pt-br/), em português, como no histórico (`chore: cria projeto Angular inicial`):

```
<tipo>(<escopo opcional>): <descrição no presente, em minúsculas e sem ponto final>
```

- Tipos: `feat`, `fix`, `refactor`, `style`, `docs`, `perf`, `build`, `ci`, `chore`, `revert`.
- O escopo é o nome da feature (`feat(auth): adiciona tela de login`) ou `shared` / `core`.
- Mudança incompatível leva `!` após o tipo/escopo e um rodapé `BREAKING CHANGE:`.

## Comandos

```bash
npm start                  # dev server em http://localhost:4200
npm run build              # build de produção em dist/
npx prettier --write src   # formatação (não há lint configurado)
npx ng generate component features/<feature>/components/<nome> --skip-tests
```

`npm run build` é a forma de verificar uma mudança: os tipos são estritos, inclusive nos templates (`strictTemplates`). O build de produção falha se o estilo de um componente passar de 8kB (aviso em 4kB).

## Arquitetura

Angular 21 com componentes standalone, sem NgModules e sem `zone.js` (zoneless: o estado que afeta o template deve estar em signals). Estilos em SCSS. Arquivos e classes não usam o sufixo `Component` (`app.ts` exporta `App`).

Estrutura de pastas:

```
src/app/
  core/                # singletons da aplicação: interceptors, guards, layout raiz
  shared/ui/atoms/     # elementos básicos, sem conhecimento de domínio
  shared/ui/molecules/ # combinações de átomos, também sem domínio
  features/<feature>/  # uma slice: páginas, componentes, serviços, modelos e <feature>.routes.ts
```

- Cada feature é carregada sob demanda a partir de `app.routes.ts` (`loadChildren` / `loadComponent`).
- Uma feature não importa de outra. O que duas features precisam sobe para `shared/` (ou `core/`, se for um singleton).
- `shared/ui` recebe dados por `input()`, avisa por `output()` e aceita conteúdo por `<ng-content>`. Não injeta serviços de feature nem faz HTTP.
- Componentes de página, dentro da feature, buscam os dados e compõem os componentes menores.
- Atomic design: átomos e moléculas ficam em `shared/ui`; organismos e templates de domínio, em `features/<feature>/components`; páginas, em `features/<feature>/pages`.
- Átomos sobre elementos nativos usam seletor de atributo (`input[appInput]`, `button[appButton]`).
- Cores vêm das variáveis CSS definidas em `src/styles.scss`.
- Arquivos estáticos de `src/assets` são servidos em `/assets`.
- Antes de criar um componente, procure em `shared/ui` um que possa ser reutilizado ou generalizado.

## Contexto do repositório

Este é o frontend do CodeConnect. Pastas irmãs: `../backend` (projeto Maven) e `../assets-code-connect` (logo, ícones e imagens para a interface).
