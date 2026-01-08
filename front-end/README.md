# 💰 Carteira Digital - Sistema de Gestão Financeira

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.1.1-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.3-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)

**Uma aplicação moderna e segura para gestão de finanças pessoais**

_Desenvolvido com as mais recentes tecnologias web para oferecer uma experiência excepcional_

</div>

---

### ✨ Principais Características

- 🔐 **Autenticação Segura** - Sistema JWT com proteção de rotas
- 💸 **Transferências Instantâneas** - Envie dinheiro para outros usuários
- 💰 **Depósitos Simples** - Adicione fundos à sua carteira
- ↩️ **Reversão de Transações** - Desfaça operações quando necessário
- 📊 **Histórico Completo** - Visualize todas suas transações
- 🎨 **Interface Moderna** - Design dark com efeito glassmorphism
- 📱 **Totalmente Responsivo** - Funciona perfeitamente em todos os dispositivos

---

## 🚀 Tecnologias Utilizadas

### Frontend

- **[Next.js 16.1.1](https://nextjs.org/)** - Framework React com App Router
- **[React 19.2.3](https://react.dev/)** - Biblioteca para interfaces de usuário
- **[TypeScript 5](https://www.typescriptlang.org/)** - Superset tipado do JavaScript
- **[Tailwind CSS 4](https://tailwindcss.com/)** - Framework CSS utilitário
- **[Axios](https://axios-http.com/)** - Cliente HTTP para comunicação com API

### Backend

- **[AdonisJS](https://adonisjs.com/)** - Framework Node.js robusto
- **[TypeScript](https://www.typescriptlang.org/)** - Desenvolvimento tipado
- **[JWT](https://jwt.io/)** - Autenticação segura
- **[PostgreSQL](https://www.postgresql.org/)** - Banco de dados relacional

---

## 🎨 Design System

### Paleta de Cores

- **Fundo Principal**: Gradiente azul-roxo (`from-blue-900 via-purple-900 to-blue-800`)
- **Containers**: Glassmorphism com `backdrop-blur-md`
- **Texto**: Tons de slate para hierarquia visual
- **Acentos**: Azul para ações primárias, verde para confirmações

### Componentes Principais

- **BalanceCard**: Exibe saldo com animações suaves
- **TransactionList**: Lista expansível de transações
- **Modais**: Transferência, depósito e confirmação
- **Formulários**: Design consistente com validação em tempo real

---

## 📦 Instalação e Execução

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- PostgreSQL

### Frontend

```bash
# Clone o repositório
git clone [url-do-repositorio]

# Entre na pasta do frontend
cd front-end

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local

# Execute em modo de desenvolvimento
npm run dev

# Acesse http://localhost:3000
```

### Variáveis de Ambiente

```env
NEXT_PUBLIC_API_URL=http://localhost:3333
```

### Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento
npm run build    # Build de produção
npm run start    # Executa build de produção
npm run lint     # Verificação de código
```

---

## 🏗️ Estrutura do Projeto

```
src/
├── app/                    # App Router do Next.js
│   ├── dashboard/         # Dashboard principal
│   ├── login/            # Página de login
│   └── register/         # Página de cadastro
├── components/            # Componentes reutilizáveis
│   ├── BalanceCard.tsx   # Card de saldo
│   ├── TransactionList.tsx # Lista de transações
│   ├── TransferModal.tsx  # Modal de transferência
│   ├── DepositModal.tsx   # Modal de depósito
│   └── ConfirmModal.tsx   # Modal de confirmação
├── contexts/             # Contextos React
│   └── AuthContext.tsx   # Contexto de autenticação
├── services/            # Serviços de API
│   ├── auth.service.ts  # Autenticação
│   └── transaction.service.ts # Transações
├── types/               # Definições TypeScript
│   └── index.ts        # Interfaces principais
└── globals.css         # Estilos globais
```

---

## 🔌 Integração com API

### Endpoints Utilizados

#### Autenticação

```typescript
POST / auth / login; // Login de usuário
POST / auth / register; // Cadastro de usuário
GET / auth / me; // Dados do usuário logado
```

#### Transações

```typescript
GET / transactions; // Lista transações do usuário
POST / transactions / transfer; // Nova transferência
POST / transactions / deposit; // Novo depósito
POST / transactions / reverse; // Reverter transação
```

### Interceptors

- **Request**: Adiciona token JWT automaticamente
- **Response**: Trata erros de autenticação globalmente

---

## 🎯 Funcionalidades Detalhadas

### 🔐 Sistema de Autenticação

- Login/cadastro com validação
- Proteção de rotas privadas
- Gerenciamento automático de tokens
- Logout com limpeza de sessão

### 💸 Sistema de Transações

- **Transferências**: Entre usuários por email
- **Depósitos**: Adicionar fundos à carteira
- **Reversões**: Apenas o receptor pode reverter
- **Validações**: Saldo suficiente, usuários válidos

### 📊 Interface de Usuário

- **Dashboard responsivo** com resumo financeiro
- **Lista expandível** de transações
- **Modais intuitivos** para ações
- **Feedback visual** para todas as operações
- **Formatação brasileira** para valores e datas

### 🛡️ Segurança

- Validação client-side e server-side
- Sanitização de dados de entrada
- Proteção contra CSRF
- Headers de segurança configurados

---

## 🧪 Qualidade de Código

### Ferramentas

- **ESLint**: Análise estática de código
- **TypeScript**: Tipagem forte
- **Prettier**: Formatação consistente

### Boas Práticas

- Componentes funcionais com hooks
- Separação clara de responsabilidades
- Tratamento adequado de erros
- Loading states para UX fluida

---

### Build Manual

```bash
npm run build
npm start
```

---

## 📝 Changelog

### v1.0.0 - Janeiro 2026

- ✨ Sistema completo de autenticação
- ✨ Funcionalidades de transações (transferir, depositar, reverter)
- ✨ Interface moderna com theme escuro
- ✨ Design responsivo e glassmorphism
- ✨ Integração completa com backend AdonisJS
- ✨ Validação e formatação brasileira
- 🐛 Correções de hidratação SSR
- 🎨 Otimizações de UX/UI

---

<div align="center">

**[⬆ Voltar ao topo](#-carteira-digital---sistema-de-gestão-financeira)**

</div>
