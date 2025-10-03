#!/bin/sh

# Roda o prisma generate para garantir que o client está atualizado
echo "Running Prisma Generate..."
pnpm prisma generate

# Executa o comando principal do container (o que foi passado no CMD do Dockerfile)
exec "$@"