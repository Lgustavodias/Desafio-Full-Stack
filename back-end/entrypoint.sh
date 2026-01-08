#!/bin/sh
# Script para executar migrações dentro do container

echo "Aguardando banco de dados..."
sleep 5

echo "Executando migrações..."
node build/bin/console.js migration:run --force

echo "Iniciando aplicação..."
exec node build/bin/server.js
