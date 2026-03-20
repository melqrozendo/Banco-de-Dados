******Rodar o Node.js eo MongoDB juntos******
link: https://www.youtube.com/watch?v=D_ha0g9yS2E

O Docker usa o conceito de Rede (Network). Quando os containers estão na mesma rede, 
eles conseguem conversar entre si usando apenas o nome do serviço (em vez de 127.0.0.1).

0. Iniciar projeto como os comandos:
### npm init -y
### npm install express mongoose

1. Crie o arquivo Dockerfile
Na raiz do seu projeto (ao lado do package.json), crie um arquivo chamado exatamente 
Dockerfile (sem extensão). Ele ensina o Docker a montar a imagem da sua aplicação.

2. Crie o arquivo .dockerignore
Crie este arquivo para evitar que o Docker copie sua pasta node_modules local (isso deixaria o processo lento e causaria erros).
node_modules
npm-debug.log

3. Ajuste a conexão no db.js
Este é o ponto mais importante. Quando rodamos tudo no Docker, o Node não deve mais procurar por 127.0.0.1, mas sim pelo nome do serviço definido no Docker Compose.
No seu db.js:
// Antes: 'mongodb://127.0.0.1:27017/minhaApiDB'
// Agora: Usamos o nome 'mongodb' (definido no docker-compose)
### await mongoose.connect('mongodb://mongodb:27017/minhaApiDB');

4. Atualize o docker-compose.yml
Agora vamos adicionar o serviço da sua API ao arquivo que já tínhamos

5. Comandos para rodar tudo
#### docker-compose up --build: (O --build garante que o Docker monte sua imagem Node com as alterações mais recentes do código).
OU
### docker-compose stop: Pare os containers
### docker-compose up -d: Suba-os novamente
### docker-compose logs -f api: Isso mostra os erros do Node dentro do container
### docker exec -it minha-api-node sh: Permite que você navegue nas pastas dentro do container para ver se os arquivos foram copiados
### docker-compose down -v --build: Apaga tudo, inclusive os dados do banco, e reconstrói as imagens do zero

CMD PAR RODAR PROJETO:
### npm init -y
### npm install express mongoose
### npm install ejs
### npm install morgan (biblioteca que avisa no terminal todo acesso a endpoints)
### docker-compose up -d
### docker ps

### curl http://localhost:3000/usuarios (verificar rota)
### docker logs -f node-container-v.1 (visualizar Logs)

******Observação********
Por que usar .render em vez de .send?

    .send / .json: Usado para APIs que retornam dados puros (geralmente para o Front-end ler via JavaScript).

    .render: Usado para Server-Side Rendering (SSR), onde o servidor já entrega o HTML pronto com os dados inseridos (ótimo para SEO e páginas administrativas rápidas).

******Observação********
# Ambiente idêntico: O que roda na sua máquina vai rodar exatamente igual no servidor de produção.
# Isolamento: Você não precisa de Node.js ou MongoDB instalados no seu Windows/Mac/Linux. Só precisa do Docker.
# Escalabilidade: Se precisar de 3 instâncias da sua API para aguentar tráfego, o Docker facilita isso absurdamente.

**********Para rodar com Nodemon**********
Sem que você precise rodar o docker-compose up --build toda hora.

Para isso, precisamos de dois ajustes: configurar o Bind Mount (para o Docker "enxergar" seus arquivos locais) e ajustar o comando de inicialização.

1.Instalamos a dependencia
### npm install --save-dev nodemon

2.No seu package.json, adicione ou edite o script start:
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}

3.Ajuste no Dockerfile
Para o ambiente de desenvolvimento, vamos mudar o comando final para rodar o script dev.
//
FROM node:20

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

# Alteramos para rodar o script que usa o nodemon
CMD ["npm", "run", "dev"]
//

4.docker-compose.yml
Aqui é onde a mágica acontece. Precisamos usar volumes para espelhar sua pasta local com a pasta do container.

//
services:
  api:
    build: .
    container_name: minha-api-node
    ports:
      - "3000:3000"
    volumes:
      - .:/usr/src/app            # Espelha o código da pasta atual
      - /usr/src/app/node_modules # Protege o node_modules do container (não sobrescreve)
    depends_on:
      - mongodb
    environment:
      - NODE_ENV=development
      - CHOKIDAR_USEPOLLING=true  # IMPORTANTE: Força o nodemon a perceber mudanças no Windows/Docker

  mongodb:
    image: mongo:latest
    container_name: meu-mongo-container
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db

volumes:
  mongo-data:
//

Obs: Por que usar CHOKIDAR_USEPOLLING=true?

O Docker no Windows/Mac roda dentro de uma máquina virtual leve. Às vezes, o evento do sistema de arquivos (quando você salva o arquivo no VS Code) não chega até o Linux dentro do container. Essa variável de ambiente força o Nodemon a "ficar olhando" os arquivos constantemente, garantindo que ele reinicie.

5.Rodar tudo com o comando:
### docker-compose up