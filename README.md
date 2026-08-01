# Portfólio — Felipe Alves

Portfólio pessoal construído com **Next.js 16 + React 19 + Tailwind CSS**, com
animações interativas (scroll reveal, tilt 3D, cursor glow) e um formulário de
contato integrado a um **backend em Java (Spring Boot) que envia emails via
Resend**.

## Estrutura

```
.
├── app/               # Rotas e layout do Next.js (App Router)
├── components/        # Seções do portfólio e componentes de UI/animação
├── lib/                # Utils, schema de validação e client da API
└── backend/            # API Java (Spring Boot) — envio de email via Resend
    └── README.md       # instruções específicas do backend
```

## Frontend

### Instalação

```bash
npm install
```

### Ambiente

Copie `.env.local.example` para `.env.local` e ajuste a URL da API:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

### Rodando

```bash
npm run dev
```

Acesse `http://localhost:3000`.

### Interatividade / animações

- **Scroll reveal**: as seções (Sobre, Conhecimentos, Projetos, Contato) animam
  suavemente ao entrar na viewport (`components/scroll-reveal.tsx`).
- **Cursor glow**: um brilho sutil segue o cursor pela página em telas maiores
  (`components/cursor-glow.tsx`).
- **Tilt 3D nos projetos**: os cards de projeto inclinam levemente conforme o
  mouse se move sobre eles (`components/project-card.tsx`).
- **Botão magnético**: o CTA principal do Hero reage à proximidade do cursor
  (`components/magnetic-button.tsx`).
- **Barra de progresso de leitura**: na navbar e no botão "voltar ao topo"
  (`components/scroll-to-top.tsx`).
- **Formulário de contato**: validação em tempo real (React Hook Form + Zod),
  estados de carregamento/sucesso animados e notificações (`sonner`).

Todas as animações reaproveitam a paleta de cores e o padrão visual (bordas
arredondadas, blur, gradientes primary→accent) que já existiam no projeto.

## Backend (Java + Resend)

A API que envia os emails do formulário fica em [`backend/`](./backend). Ela já
está pronta — basta configurar sua chave do Resend. Veja o passo a passo
completo em [`backend/README.md`](./backend/README.md).

Resumo rápido:

```bash
cd backend
cp .env.example .env   # preencha RESEND_API_KEY, RESEND_FROM_EMAIL, RESEND_TO_EMAIL
mvn spring-boot:run
```

## Stack

**Frontend:** Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion,
React Hook Form, Zod.

**Backend:** Java 21, Spring Boot, Spring Web (RestClient), Bean Validation,
Resend (API de email).
