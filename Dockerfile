# Imagem base do Node.js
FROM node:18

# Diretório de trabalho dentro do contêiner
WORKDIR /usr/src/app

COPY docker-entrypoint.sh ./

# Copiar package.json e package-lock.json (ou yarn.lock) para o diretório de trabalho
COPY package*.json pnpm-lock.yaml ./

# Instalar o pnpm e as dependências
RUN npm install -g pnpm
RUN pnpm install

# Copiar o restante do código da aplicação
COPY . .

# Define o script como o ponto de entrada
ENTRYPOINT ["./docker-entrypoint.sh"]

# Expor a porta que a aplicação irá rodar
EXPOSE 3000

# Comando para rodar a aplicação
CMD ["pnpm", "dev"]