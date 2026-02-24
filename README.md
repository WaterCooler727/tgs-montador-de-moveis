# TGS Montador de Móveis

Site portfólio para o serviço de montagem de móveis TGS, desenvolvido em React + TypeScript com painel administrativo para gerenciamento de conteúdo.

**Site:** [tgsmontadordemoveis.com.br](https://www.tgsmontadordemoveis.com.br)

---

## Tecnologias

- **React 18** + **TypeScript**
- **Vite** — bundler e servidor de desenvolvimento
- **Tailwind CSS** — estilização
- **Lucide React** — ícones
- **PHP** — API de dados e upload de imagens (hospedado no Hostinger)

---

## Estrutura do Projeto

```
/
├── public/
│   ├── .htaccess          # Configuração SPA para Apache (Hostinger)
│   ├── favicon.svg
│   └── imgs/              # Imagens estáticas do portfólio
├── src/
│   ├── components/
│   │   ├── admin/         # Painel administrativo
│   │   │   ├── AdminWrap.tsx
│   │   │   ├── AdminProjects.tsx
│   │   │   ├── AdminTestimonials.tsx
│   │   │   ├── AdminFAQ.tsx
│   │   │   └── AdminSettings.tsx
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Projects.tsx
│   │   ├── Testimonials.tsx
│   │   ├── FAQ.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx
│   ├── contexts/          # Context API (estado global)
│   ├── hooks/             # Hooks customizados
│   ├── lib/
│   │   ├── api.ts         # Funções getData / setData (comunicação com api.php)
│   │   ├── upload.ts      # Upload de imagens para o servidor
│   │   ├── sanitize.ts    # Sanitização de inputs do admin
│   │   └── gtag.ts        # Google Analytics / Ads
│   ├── pages/             # Páginas da aplicação
│   ├── App.tsx
│   └── main.tsx
├── api.php                # API REST em PHP (leitura/escrita de JSON)
├── upload.php             # Endpoint PHP para upload de imagens
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

---

## Funcionalidades

### Site público
- Página única (SPA) com seções: Hero, Sobre, Serviços, Projetos, Depoimentos, FAQ e Contato
- Botão flutuante de WhatsApp
- Design responsivo (mobile-first)
- Google Analytics integrado

### Painel Administrativo (`/admin`)
- Gerenciamento de projetos com upload de fotos
- Gerenciamento de depoimentos
- Gerenciamento de perguntas frequentes (FAQ)
- Configurações gerais do site (telefone, endereço, horário, cores)
- Todos os dados são sincronizados com o servidor via API PHP

---

## Como Rodar Localmente

### Pré-requisitos
- Node.js 18+
- npm

### Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

O site estará disponível em `http://localhost:5173`.

> **Obs:** Em desenvolvimento, as chamadas à API PHP (`api.php`) apontam para o servidor em produção. Para desenvolver com dados locais, você precisa de um servidor PHP (ex: XAMPP) com os arquivos `api.php` e `upload.php` configurados localmente.

---

## Build e Deploy

O projeto é hospedado no **Hostinger** com arquivos estáticos + PHP.

### Gerar o build

```bash
npm run build
```

Os arquivos de produção serão gerados na pasta `dist/`.

### Deploy manual (via Hostinger File Manager ou FTP)

1. Faça o build com `npm run build`
2. Envie o conteúdo da pasta `dist/` para `public_html/` no Hostinger
3. Certifique-se de que os arquivos `api.php` e `upload.php` também estão em `public_html/`
4. O arquivo `public/.htaccess` já é copiado automaticamente para `dist/` pelo Vite

### Estrutura esperada no servidor

```
public_html/
├── index.html
├── assets/
├── .htaccess
├── api.php
├── upload.php
├── data/          # Criado automaticamente pelo api.php
└── uploads/       # Criado automaticamente pelo upload.php
```

---

## API PHP

### `api.php`
API REST simples que lê e grava arquivos JSON na pasta `data/`.

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `api.php?resource=projects` | Retorna dados de projetos |
| POST | `api.php?resource=projects` | Salva dados de projetos |

Recursos disponíveis: `projects`, `testimonials`, `faqs`, `settings`, `wrap-projects`, `wrap-colors`.

Requer header `Authorization: Bearer <secret>` para requisições POST.

### `upload.php`
Recebe imagens via `multipart/form-data` e salva em `uploads/`, retornando a URL pública do arquivo.

---

## Scripts Disponíveis

```bash
npm run dev        # Servidor de desenvolvimento
npm run build      # Build de produção
npm run preview    # Preview do build localmente
npm run lint       # Verificação de lint (ESLint)
npm run typecheck  # Verificação de tipos (TypeScript)
```