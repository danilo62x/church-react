# Igreja / React

[Read in English](./README.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE) ![Free](https://img.shields.io/badge/price-free-brightgreen)

Plataforma para igreja em React 19 + Tailwind: site público (eventos, cultos, sobre, ministérios, contribuir) e área de gestão com dashboard (membros, eventos, contribuições, células), membros, eventos/agenda, células/grupos e contribuições (dízimos/ofertas). i18n pt-BR/en/es, PWA, dark mode.

## Destaques

- Eventos, cultos e ministérios
- Membros e células/grupos
- Contribuições: dízimos e ofertas
- Dashboard: membros e contribuições
- i18n pt-BR/en/es, PWA, dark mode

## Telas em destaque

- Eventos: Agenda pública
- Membros: Cadastro e células
- Contribuições: Dízimos e ofertas
- Dashboard: Membros e KPIs

## Stack

- React 19
- TypeScript
- Vite 6
- Tailwind CSS v4
- Zustand
- React Router 7
- ApexCharts
- Formik

## Requisitos

- Node.js 20 ou mais novo, com npm

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento mostra a URL local para abrir.

Conta de demonstração:

- `secretaria@igreja.com` / `demo123`

## Build de produção

```bash
npm run build
```

Gera o pacote de produção em `dist/`; para conferir localmente, `npm run preview`. Qualquer hospedagem estática serve; para as rotas no cliente, redirecione caminhos desconhecidos para `index.html`.

## Estrutura do projeto

```
src/
├── assets/  styles
├── components/  app, church, layout, ui
├── data/
├── hooks/
├── i18n/  locales
├── lib/
├── pages/  app, public
├── stores/
```

## Outras tecnologias

Este template também existe em outras 4 tecnologias, com as mesmas telas e a mesma identidade visual. Todas são gratuitas:

- Vue 3: https://github.com/danilo62x/church-vue3
- Angular 19: https://github.com/danilo62x/church-angular
- Laravel 11: https://github.com/danilo62x/church-laravel
- HTML estático: https://github.com/danilo62x/church-html

Mais templates gratuitos (painéis admin, sistemas por segmento e apps Flutter): https://github.com/danilo62x?tab=repositories

## Licença

[MIT](./LICENSE), copyright 2026 Danilo Quinelato.
