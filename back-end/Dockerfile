# Estágio de build
FROM node:20-alpine AS builder

WORKDIR /app

# Instalar dependências do sistema necessárias para build
RUN apk add --no-cache python3 make g++

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar dependências
RUN npm ci

# Copiar código fonte
COPY . .

# Build da aplicação
RUN npm run build

# Estágio de produção
FROM node:20-alpine

WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar apenas dependências de produção + pino-pretty para logs
RUN npm ci --production && npm install pino-pretty

# Copiar build do estágio anterior
COPY --from=builder /app/build ./build

# Copiar script de entrypoint
COPY entrypoint.sh ./
RUN chmod +x entrypoint.sh

# Expor porta
EXPOSE 3333

# Comando para iniciar a aplicação
ENTRYPOINT ["./entrypoint.sh"]
