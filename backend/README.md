# API do VALORA

A API recebe as operações do front-end, valida os dados básicos e grava as informações no PostgreSQL usando Prisma.

## Tecnologias

- Node.js 20.19 ou superior.
- Express 5.
- Prisma ORM 6.
- PostgreSQL no Neon.

## 1. Configurar o banco

Crie um projeto PostgreSQL no [Neon](https://console.neon.tech/) e copie as duas URLs de conexão do mesmo banco:

- **Pooled connection:** use em `DATABASE_URL`.
- **Direct connection:** use em `DIRECT_URL`.

Copie o arquivo de exemplo:

```powershell
Copy-Item .env.example .env
```

No Linux ou macOS:

```bash
cp .env.example .env
```

Edite `backend/.env` e substitua os valores de exemplo pelas URLs do seu banco. Não publique esse arquivo e não compartilhe as senhas.

O arquivo também permite configurar `PORT` e `FRONTEND_URL`. Sem configuração, a API usa a porta `3000`; para desenvolvimento local, o endereço do front-end é `http://localhost:5173`.

## 2. Instalar dependências e criar as tabelas

Execute os comandos dentro da pasta `backend`:

```bash
npm install
npm run db:generate
npm run db:migrate
```

A estrutura do banco possui seis tabelas:

- `equipamentos`
- `setores`
- `localizacoes`
- `fornecedores`
- `manutencoes`
- `tarefas`

## 3. Importar os dados iniciais

```bash
npm run db:seed
```

A carga inicial está no arquivo `prisma/seed-data.json`.

**Atenção:** o seed apaga os dados existentes nessas seis tabelas e importa novamente os registros do arquivo. Execute somente em uma base nova ou depois de fazer backup.

## 4. Iniciar a API

```bash
npm run dev
```

A API fica disponível em `http://localhost:3000`.

Para verificar se a API consegue acessar o banco, abra:

```text
http://localhost:3000/api/health
```

Uma resposta com `status: ok` indica que a consulta de verificação foi executada.

## 5. Iniciar o front-end

Em outro terminal, volte para a pasta principal do projeto:

```bash
cd ..
npm install
npm run dev
```

O front-end usa `VITE_API_URL`. Quando essa variável não está definida, chama `http://localhost:3000`.

## Endpoints

Os mesmos métodos estão disponíveis para os recursos listados abaixo.

| Método | Caminho | Ação |
|---|---|---|
| GET | `/equipamentos` | Lista os equipamentos. |
| GET | `/equipamentos/:id` | Consulta um equipamento. |
| POST | `/equipamentos` | Cadastra um equipamento. |
| PATCH / PUT | `/equipamentos/:id` | Atualiza os dados do equipamento. |
| DELETE | `/equipamentos/:id` | Exclui um equipamento, respeitando os vínculos. |

O CRUD também está disponível para `/setores`, `/localizacoes`, `/fornecedores`, `/manutencoes` e `/tarefas`.

Para listar tarefas de uma manutenção específica:

```text
GET /tarefas?manutencaoId=1
```

## Comandos do banco

| Comando | Ação |
|---|---|
| `npm run db:generate` | Gera o Prisma Client. |
| `npm run db:migrate` | Executa migrações no ambiente de desenvolvimento. |
| `npm run db:deploy` | Aplica migrações já criadas. |
| `npm run db:seed` | Recarrega os dados iniciais. |
| `npm run db:studio` | Abre o Prisma Studio. |

## Observação sobre o login

A tela de login do front-end é apenas demonstrativa. Ela valida se os campos foram preenchidos, mas não consulta usuários nem senhas no banco. A API também não possui autenticação ou controle de acesso nesta versão. Antes de usar o sistema em produção, será necessário implementar esse controle e proteger as rotas.
