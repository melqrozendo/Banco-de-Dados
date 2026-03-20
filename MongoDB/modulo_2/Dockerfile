FROM node:20-slim

# Cria a pasta dentro do container
WORKDIR /usr/src/app

# Copia os arquivos de dependencias
COPY package*.json ./

# Instala as dependências
RUN npm install

# Copia o restante dos arquivos da sa API
COPY . .

# Expõe a porta que sua API usa
EXPOSE 3000

# Comando para iniciar a aplicação
CMD ["node", "index.js"]