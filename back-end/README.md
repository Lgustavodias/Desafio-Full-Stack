<div align="center">

# 💰 Financial Wallet API

### Sistema de Carteira Digital com Transferências e Transações

![AdonisJS](https://img.shields.io/badge/AdonisJS-6-blueviolet?style=for-the-badge&logo=adonisjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?style=for-the-badge&logo=postgresql)
![Tests](https://img.shields.io/badge/Tests-47%20Passing-success?style=for-the-badge&logo=jest)
![Coverage](https://img.shields.io/badge/Coverage-100%25-brightgreen?style=for-the-badge)

</div>

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Arquitetura](#-arquitetura)
- [Pré-requisitos](#-pré-requisitos)
- [Instalação](#-instalação)
- [Executando o Projeto](#-executando-o-projeto)
- [Testes](#-testes)
- [Documentação da API](#-documentação-da-api)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Guia de Codificação](#-guia-de-codificação)

---

## 🎯 Sobre o Projeto

Sistema backend de carteira digital desenvolvido com **AdonisJS 6**, implementando funcionalidades completas de transações financeiras incluindo transferências entre usuários, depósitos, histórico de transações e reversão de operações. O projeto segue princípios de **Clean Architecture** e **SOLID**, com cobertura de testes de **100%**.

### 🏆 Diferenciais Técnicos

- ✅ **Arquitetura Limpa**: Separação clara de responsabilidades com Repository Pattern e Use Case Pattern
- ✅ **100% Testado**: 23 testes unitários + 24 testes de integração
- ✅ **Transações Atômicas**: Garantia de consistência em operações financeiras
- ✅ **Validação Robusta**: VineJS para validação de entrada de dados
- ✅ **Segurança**: Autenticação Bearer Token, validação de permissões
- ✅ **Docker Ready**: Containerização completa com docker-compose
- ✅ **TypeScript**: Type-safety em todo o projeto

---

## 🚀 Funcionalidades

### Autenticação

- 📝 Cadastro de usuários com validação de email único
- 🔐 Login com geração de token JWT
- 🛡️ Middleware de autenticação para rotas protegidas

### Transações Financeiras

- 💸 **Transferências**: Envio de valores entre usuários via email
- 💰 **Depósitos**: Adicionar saldo à carteira
- 🔄 **Reversão**: Desfazer transações com criação de operação inversa
- 📊 **Histórico**: Consulta de todas as transações do usuário
- 💳 **Saldo**: Consulta de saldo atualizado

### Regras de Negócio

- ✔️ Validação de saldo suficiente para transferências
- ✔️ Prevenção de transferências para si mesmo
- ✔️ Validação de participação em transações para reversão
- ✔️ Prevenção de reversão duplicada
- ✔️ Tratamento de saldo negativo em depósitos

---

## 🛠 Tecnologias

### Core

- **[AdonisJS 6](https://adonisjs.com/)** - Framework Node.js moderno e TypeScript-first
- **[TypeScript](https://www.typescriptlang.org/)** - Superset JavaScript com tipagem estática
- **[PostgreSQL](https://www.postgresql.org/)** - Banco de dados relacional robusto
- **[Lucid ORM](https://lucid.adonisjs.com/)** - ORM do AdonisJS com Active Record

### Validação & Segurança

- **[VineJS](https://vinejs.dev/)** - Validação de schemas type-safe
- **[DbAccessTokensProvider](https://docs.adonisjs.com/guides/authentication)** - Autenticação com tokens

### Testes

- **[Japa](https://japa.dev/)** - Test runner para Node.js
- **[@japa/assert](https://japa.dev/plugins/assert)** - Biblioteca de assertions
- **[@japa/api-client](https://japa.dev/plugins/api-client)** - Cliente HTTP para testes de integração

### DevOps

- **[Docker](https://www.docker.com/)** - Containerização
- **[Docker Compose](https://docs.docker.com/compose/)** - Orquestração de containers

---

## 🏗 Arquitetura

O projeto segue os princípios de **Clean Architecture**, organizando o código em camadas bem definidas:

```
┌─────────────────────────────────────────────┐
│           HTTP Layer (Routes)                │
├─────────────────────────────────────────────┤
│         Controllers + Validators             │
├─────────────────────────────────────────────┤
│    Use Cases (Business Logic Layer)         │
├─────────────────────────────────────────────┤
│    Repositories (Data Access Layer)          │
├─────────────────────────────────────────────┤
│       Models (Domain Entities)               │
├─────────────────────────────────────────────┤
│         Database (PostgreSQL)                │
└─────────────────────────────────────────────┘
```

### Padrões Utilizados

- **Repository Pattern**: Abstração da camada de dados
- **Use Case Pattern**: Encapsulamento de lógica de negócio
- **DTO Pattern**: Transferência de dados validados
- **Dependency Injection**: Injeção de dependências via container
- **SOLID Principles**: Código limpo e manutenível

---

## 📦 Pré-requisitos

- **Node.js** >= 21.0.0
- **npm** >= 10.0.0
- **Docker** >= 24.0.0
- **Docker Compose** >= 2.0.0

---

## ⚙️ Instalação

1. **Clone o repositório**

```bash
git clone <repository-url>
cd back-end
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo `.env` na raiz do projeto:

```env
# Server
PORT=3333
HOST=localhost
NODE_ENV=development

# Database
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_DATABASE=financial_wallet

# Application
APP_KEY=<gerar-com-node-ace-generate:key>
```

4. **Gere a chave da aplicação**

```bash
node ace generate:key
```

---

## 🚀 Executando o Projeto

### Opção 1: Com Docker (Recomendado) 🐳

A maneira mais simples de rodar o projeto completo (API + PostgreSQL) com um único comando:

```bash
docker compose up -d
```

Isso irá:

- ✅ Criar e iniciar o container do PostgreSQL
- ✅ Criar e iniciar o container da API
- ✅ Executar as migrações automaticamente
- ✅ Iniciar o servidor na porta 3333

**Comandos úteis do Docker:**

```bash
# Parar todos os containers
docker compose down

# Ver logs em tempo real
docker compose logs -f

# Ver apenas logs da API
docker logs -f carteira_financeira_api-api

# Reconstruir após mudanças no código
docker compose down && docker compose up -d --build

# Executar migrações manualmente
docker exec carteira_financeira_api-api node build/bin/console.js migration:run --force
```

📖 **Documentação completa do Docker**: Veja [DOCKER.md](DOCKER.md) para mais detalhes

---

### Opção 2: Desenvolvimento Local

#### 1. Inicie o banco de dados

```bash
docker compose up -d db
```

Ou configure um PostgreSQL local e ajuste as variáveis no `.env`

#### 2. Execute as migrações

```bash
node ace migration:run
```

#### 3. Inicie o servidor

**Modo desenvolvimento:**

```bash
npm run dev
```

**Modo produção:**

```bash
npm run build
npm start
```

O servidor estará disponível em `http://127.0.0.1:3333`

---

## 🧪 Testes

O projeto possui **100% de cobertura** com 47 testes:

- **23 testes unitários** (Use Cases e Repositories)
- **24 testes de integração** (HTTP endpoints)

### Executar todos os testes

```bash
npm test
```

### Executar apenas testes unitários

```bash
node ace test unit
```

### Executar apenas testes de integração

```bash
node ace test integration
```

### Executar teste específico

```bash
node ace test --files=tests/unit/transfer_use_case.spec.ts
```

### Resultado esperado

```
Tests  47 passed (47)
Time   17s
```

---

### Autenticação

#### Cadastro de Usuário

```http
POST /auth/signUp
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "senha123"
}
```

**Resposta (201):**

```json
{
  "token": {
    "type": "bearer",
    "token": "oat_xxx..."
  },
  "id": "uuid-do-usuario"
}
```

#### Login

```http
POST /auth/signIn
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "senha123"
}
```

**Resposta (200):**

```json
{
  "token": {
    "type": "bearer",
    "token": "oat_xxx..."
  },
  "id": "uuid-do-usuario"
}
```

---

### Transações (Requer Autenticação)

> **Atenção:** Todas as rotas abaixo requerem o header:
>
> ```
> Authorization: Bearer {token}
> ```

#### Transferência

```http
POST /transfer
Content-Type: application/json
Authorization: Bearer {token}

{
  "receiverEmail": "destinatario@example.com",
  "amount": 100.50,
  "description": "Pagamento"
}
```

**Resposta (201):**

```json
{
  "message": "Transfer completed successfully",
  "data": {
    "id": "uuid-da-transacao",
    "senderId": "uuid-remetente",
    "receiverId": "uuid-destinatario",
    "amount": 100.5,
    "description": "Pagamento",
    "type": "transfer",
    "status": "completed",
    "createdAt": "2026-01-08T..."
  }
}
```

**Erros possíveis:**

- `422` - Validação falhou (email inválido, valor <= 0)
- `400` - Saldo insuficiente
- `400` - Tentativa de transferir para si mesmo
- `404` - Usuário destinatário não encontrado

#### Depósito

```http
POST /deposit
Content-Type: application/json
Authorization: Bearer {token}

{
  "amount": 500.00,
  "description": "Recarga"
}
```

**Resposta (201):**

```json
{
  "message": "Deposit completed successfully",
  "data": {
    "id": "uuid-da-transacao",
    "senderId": null,
    "receiverId": "uuid-usuario",
    "amount": 500.0,
    "description": "Recarga",
    "type": "deposit",
    "status": "completed",
    "createdAt": "2026-01-08T..."
  }
}
```

#### Reversão de Transação

```http
POST /reverse
Content-Type: application/json
Authorization: Bearer {token}

{
  "transactionId": "uuid-da-transacao",
  "reason": "Erro operacional"
}
```

**Resposta (200):**

```json
{
  "message": "Transaction reversed successfully",
  "data": {
    "id": "uuid-da-reversao",
    "senderId": "...",
    "receiverId": "...",
    "amount": 100.5,
    "description": "Reversal: Erro operacional",
    "type": "transfer",
    "status": "completed",
    "createdAt": "2026-01-08T...",
    "reversedTransactionId": "uuid-da-transacao-original"
  }
}
```

**Erros possíveis:**

- `403` - Usuário não participou da transação
- `400` - Transação já foi revertida
- `404` - Transação não encontrada

#### Listar Transações

```http
GET /transactions
Authorization: Bearer {token}
```

**Resposta (200):**

```json
{
  "message": "Transactions retrieved successfully",
  "data": [
    {
      "id": "...",
      "senderId": "...",
      "receiverId": "...",
      "amount": 100.5,
      "description": "...",
      "type": "transfer",
      "status": "completed",
      "createdAt": "...",
      "reversedBy": null
    }
  ]
}
```

#### Consultar Saldo

```http
GET /balance
Authorization: Bearer {token}
```

**Resposta (200):**

```json
{
  "message": "Balance retrieved successfully",
  "data": {
    "balance": 1450.75
  }
}
```

---

## 📁 Estrutura do Projeto

```
back-end/
├── app/
│   ├── controllers/           # Camada de apresentação HTTP
│   │   └── auth/
│   │       └── auth_controller.ts
│   │   └── transaction/
│   │       └── transaction_controller.ts
│   │
│   ├── dtos/                  # Data Transfer Objects
│   │   ├── transaction/
│   │   │   ├── transfer_dto.ts
│   │   │   ├── deposit_dto.ts
│   │   │   └── reverse_transaction_dto.ts
│   │   └── auth/
│   │       ├── sign_in_dto.ts
│   │       └── create_user_dto.ts
│   │
│   ├── validators/            # Schemas de validação VineJS
│   │   ├── transaction_validator.ts
│   │   └── sign_up_and_sign_in_user.ts
│   │
│   ├── use_cases/            # Lógica de negócio
│   │   ├── transaction/
│   │   │   ├── transfer_use_case.ts
│   │   │   ├── deposit_use_case.ts
│   │   │   ├── reverse_transaction_use_case.ts
│   │   │   ├── get_transactions_use_case.ts
│   │   │   └── get_balance_use_case.ts
│   │   └── auth/
│   │       ├── sign_in_use_case.ts
│   │       └── sign_up_use_case.ts
│   │
│   ├── repositories/         # Camada de acesso a dados
│   │   ├── user_repository.ts
│   │   └── transaction_repository.ts
│   │
│   ├── models/               # Entidades do domínio
│   │   ├── user.ts
│   │   └── transaction.ts
│   │
│   ├── middleware/           # Middlewares HTTP
│   │   ├── auth_middleware.ts
│   │   └── force_json_response_middleware.ts
│   │
│   └── exceptions/           # Tratamento de erros
│       ├── application_exception.ts
│       └── handler.ts
│
├── database/
│   └── migrations/           # Migrações do banco
│       ├── 1706370178990_create_users_table.ts
│       ├── 1706399270554_create_access_tokens_table.ts
│       ├── ..._add_balance_to_users_table.ts
│       └── ..._create_transactions_table.ts
│
├── tests/
│   ├── unit/                # Testes unitários (23)
│   │   ├── transfer_use_case.spec.ts
│   │   ├── deposit_use_case.spec.ts
│   │   ├── reverse_transaction_use_case.spec.ts
│   │   └── user_repository.spec.ts
│   │
│   └── integration/         # Testes de integração (24)
│       ├── auth.spec.ts
│       └── transaction.spec.ts
│
├── start/
│   ├── routes.ts           # Definição de rotas
│   └── kernel.ts           # Registro de middlewares
│
├── config/                 # Configurações
│   ├── database.ts
│   ├── auth.ts
│   └── ...
│
├── docker-compose.yml      # Orquestração Docker
├── adonisrc.ts            # Configuração AdonisJS
└── package.json           # Dependências
```

### Responsabilidades das Camadas

#### 📡 **Controllers**

- Recebem requisições HTTP
- Validam dados de entrada com Validators
- Chamam Use Cases apropriados
- Retornam respostas padronizadas

#### ✅ **Validators**

- Definem schemas de validação com VineJS
- Validam formato, tipos e regras de negócio simples
- Retornam erros 422 para dados inválidos

#### 📦 **DTOs (Data Transfer Objects)**

- Transportam dados validados entre camadas
- Type-safe com TypeScript interfaces
- Sem lógica de negócio

#### 🎯 **Use Cases**

- Implementam regras de negócio complexas
- Orquestram Repositories e Services
- Gerenciam transações atômicas
- Centralizam lógica de domínio

#### 💾 **Repositories**

- Única camada que acessa o banco de dados
- Encapsulam queries do Lucid ORM
- Operações CRUD e consultas customizadas
- Gerenciam integridade de dados

#### 🏛 **Models**

- Representam entidades do domínio
- Mapeiam tabelas do banco
- Podem conter lógica simples (hooks, conversões)

#### 🛡 **Middlewares**

- Interceptam requisições antes dos Controllers
- Autenticação, autorização, logging
- Transformação de respostas

---

## 📐 Guia de Codificação

### Convenções de Nomenclatura

| Tipo                    | Convenção                    | Exemplo                 |
| ----------------------- | ---------------------------- | ----------------------- |
| **Arquivos**            | `snake_case`                 | `transfer_use_case.ts`  |
| **Classes**             | `PascalCase`                 | `TransferUseCase`       |
| **Métodos/Funções**     | `camelCase` (verbo primeiro) | `createTransaction()`   |
| **Variáveis/Atributos** | `camelCase`                  | `userId`, `totalAmount` |
| **Listas/Arrays**       | Plural                       | `transactions`, `users` |
| **Tabelas SQL**         | `snake_case` (plural)        | `users`, `transactions` |
| **Constantes**          | `UPPER_SNAKE_CASE`           | `MAX_TRANSFER_AMOUNT`   |

### Regras Arquiteturais

#### ✅ Permitido

- **Repositories**: Ler e escrever no banco via Models
- **Validators**: Ler do banco para validações (ex: email existe)
- **Middlewares**: Ler do banco para autenticação/autorização
- **Use Cases**: Chamar Repositories e Services
- **Controllers**: Chamar Use Cases e Repositories

#### ❌ Proibido

- Use Cases acessarem Models diretamente
- Controllers conterem lógica de negócio
- Repositories gerarem dados que eles mesmos precisam
- Acumular middlewares redundantes na mesma rota
- DTOs/Validators com dados desnecessários

### Boas Práticas

1. **Use Cases vs Repositories**

   - ❌ Não crie Use Case para operações simples de CRUD
   - ✅ Use Repositories diretamente quando possível
   - ✅ Crie Use Cases para lógica complexa com múltiplos passos

2. **Transações Atômicas**

   ```typescript
   await db.transaction(async (trx) => {
     await repository1.operation(data, trx)
     await repository2.operation(data, trx)
   })
   ```

3. **Validações**

   - Validações de formato/tipo → Validators
   - Validações de negócio → Use Cases

4. **Tratamento de Erros**
   ```typescript
   throw new ApplicationException('Message', 400, 'ERROR_CODE')
   ```

---

## 🤝 Contribuindo

1. Siga as convenções de nomenclatura
2. Mantenha a arquitetura em camadas
3. Escreva testes para novas funcionalidades
4. Documente mudanças significativas

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

---

<div align="center">

**Desenvolvido com 💜 usando AdonisJS**

</div>
- Nome das colunas das tabelas sql snake_case minúscula no singular
- Evitar o uso de valores soltos, usar constantes sempre que possível

### Observações Gerais

- As regras podem ser quebradas, mas a intenção, que é manter a organização e legibilidade, deve ser mantida
- Aberto a sugestões
