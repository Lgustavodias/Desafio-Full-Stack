# Projeto Full-Stack

Este projeto está distribuído em duas partes principais: **back-end** e **front-end**.

## 📁 Estrutura do Projeto

```
full-stack/
├── back-end/     # API e servidor
└── front-end/    # Interface do usuário
```

## 🔧 Back-End

O back-end é desenvolvido com **AdonisJS** e contém a API REST responsável por:

- Autenticação de usuários
- Gerenciamento de transações
- Lógica de negócio
- Banco de dados

### Tecnologias

- AdonisJS (Node.js)
- TypeScript
- PostgreSQL
- Docker

### Como Executar

O back-end utiliza **Docker** para o banco de dados e serviços:

```bash
cd back-end
docker-compose up -d  # Inicia o PostgreSQL
npm install
npm run dev
```

Para mais detalhes, consulte o [README do back-end](back-end/README.md).

## 🎨 Front-End

O front-end é desenvolvido com **Next.js** e fornece a interface do usuário para:

- Login e cadastro
- Dashboard com saldo
- Realizar depósitos e transferências
- Visualizar histórico de transações

### Tecnologias

- Next.js
- React
- TypeScript
- TailwindCSS

### Como Executar

```bash
cd front-end
npm install
npm run dev
```

Para mais detalhes, consulte o [README do front-end](front-end/README.md).

## 🚀 Executando o Projeto Completo

1. **Inicie o back-end:**

   ```bash
   cd back-end
   docker-compose up -d
   npm install
   npm run dev
   ```

2. **Inicie o front-end:**

   ```bash
   cd front-end
   npm install
   npm run dev
   ```

3. Acesse a aplicação em `http://localhost:3000`
