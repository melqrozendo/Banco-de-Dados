Uso do MongoDB com Nodejs é o caminho padrão para quem busca flexibilidade

1. Diferenção Conceitual:
MongoDB vs. MySQL (Relacional)
Imagine que você está organizando uma biblioteca:

### MySQL (Relacional): É como uma planilha rígida. Você precisa definir as colunas (Nome, Idade, E-mail) 
antes de inserir qualquer dado. Se quiser adicionar um "Telefone", precisa alterar a estrutura de toda a 
tabela. Ele usa SQL e foca em relações entre tabelas (Joins).

### MongoDB (Não Relacional/NoSQL): É como uma pasta cheia de arquivos JSON. Cada "documento" pode ter 
campos diferentes. Se um usuário tiver telefone e outro não, tudo bem. Ele foca em escalabilidade e 
velocidade de escrita.

2. Configurando o MongoDB Localmente
### Instalação: Baixe e instale o MongoDB Community Server e o MongoDB Compass (interface visual).
### No Node.js: Usaremos o Mongoose, que é a biblioteca mais popular para modelar dados do MongoDB no Node.

No seu terminal, dentro da pasta do projeto:
### npm init -y
### npm install express mongoose

3. Criando a API (Exemplo Prático)
Crie um arquivo chamado app.js. Este código conecta ao banco, define um "Esquema" (Schema) e cria as rotas de entrada e consulta.

4. Usando <docker-compose.yml> para criar um ambiente isolado e pronto para o MongoDB:
4.1 Criando o arquivo docker-compose.yml
4.2 Subindo o Banco
### docker-compose up -d
Obs: -d (detached): Faz o container rodar em segundo plano, liberando o terminal para você continuar trabalhando.
Obs: O Docker baixou a imagem oficial do Mongo, mapeou a porta 27017 do container para a sua máquina e criou um volume para que seus dados não sumam quando você desligar o Docker.

Comandos docker-compose:
### docker-compose up -d (sempre que alterar o index.js rodar o comando)
### docker ps: Lista os containers rodando.
### docker-compose stop: Para o banco sem apagar os dados.
### docker-compose down: Remove o container (mas mantém os dados no volume).
### docker-compose logs -f: Se algo der errado, use isso para ver o que o MongoDB está "reclamando".
### docker-compose down -v: (O -v remove os volumes e o container).

**************CRUD no MONGODB****************
Diferente do MySQL, onde os IDs costumam ser números (1, 2, 3...), o ID do MongoDB é um ObjectId (uma string de 24 caracteres hexadecimais). Se você tentar deletar passando um ID curto demais ou com caracteres estranhos, o Mongoose vai disparar um erro de "CastError" antes mesmo de tentar deletar. Por isso o try/catch é essencial ali.

Métodos do CRUD: (Uso do Insomnia)
1. POST
Método: POST
URL: http://localhost:3000/usuarios
Body (JSON): { "nome": "Silva", "email": "silva@gmail.com", "idade": 25 }.

2. GET
Método: GET
URL: http://localhost:3000/usuarios
Copie o valor do campo _id de um dos usuários que aparecerem.

3. GET/:ID
Método: GET
URL: http://localhost:3000/usuarios/:id
Copie o valor do campo _id de um dos usuários que aparecerem.

4. DELETE
Método: DELETE
URL: http://localhost:3000/usuarios/COLE_O_ID_AQUI
Exemplo: http://localhost:3000/usuarios/65e1fc5a8b7a2..

5. PATCH
Método: PATCH
URL: http://localhost:3000/usuarios/ID_DO_USUARIO
Body (JSON): { "idade": 35 } (Isso vai mudar apenas a idade).

6. PUT
Método: PUT
URL: http://localhost:3000/usuarios/ID_DO_USUARIO
Body (JSON): { "nome": "Nome Novo", "email": "email@novo.com", "idade": 20 }.
