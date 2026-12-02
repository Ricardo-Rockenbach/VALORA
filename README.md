# VALORA

Sistema para organizar equipamentos de TI, registrar manutenções e acompanhar a situação dos ativos.

O projeto foi desenvolvido para a disciplina **Gestão Ágil de Projetos**. A ideia é reunir em um só lugar os dados dos equipamentos e o histórico de intervenções, facilitando consultas e análises pela equipe de TI.

## O que o sistema faz

- Cadastra equipamentos, setores, localizações e fornecedores.
- Permite consultar e editar os dados dos equipamentos.
- Registra manutenções e tarefas relacionadas.
- Mantém o histórico de intervenções de cada equipamento.
- Calcula a Saúde do Equipamento com base no histórico de manutenções.
- Exibe indicadores de saúde, manutenções e resultados por setor.
- Exporta dados da tela Analytics em uma planilha Excel com abas separadas para uso em ferramentas de BI.

## Tecnologias

**Front-end:** React, Vite, React Router, CSS, ECharts e SheetJS (XLSX).

**Back-end:** Node.js, Express, Prisma ORM e PostgreSQL hospedado no Neon.

## Como executar

### Pré-requisitos

- Node.js 20.19 ou superior.
- npm.
- Git.
- Uma base PostgreSQL no Neon.

### 1. Baixar o projeto

```bash
git clone https://github.com/Ricardo-Rockenbach/VALORA.git
cd VALORA
```

### 2. Instalar as dependências do front-end

Na pasta principal do projeto:

```bash
npm install
```

### 3. Configurar o banco e iniciar a API

Entre na pasta `backend` e crie o arquivo `.env` a partir do modelo:

```bash
cd backend
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

No Linux ou macOS:

```bash
cp .env.example .env
```

Edite o arquivo `backend/.env` com as duas URLs do mesmo banco Neon:

- `DATABASE_URL`: conexão pooled, usada pela aplicação.
- `DIRECT_URL`: conexão direta, usada pelo Prisma nas migrações.

Depois, execute:

```bash
npm install
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

A API ficará disponível em `http://localhost:3000`. O endereço `http://localhost:3000/api/health` permite conferir a conexão com o banco.

**Atenção:** o comando `npm run db:seed` apaga os registros existentes nas seis tabelas antes de importar a carga inicial. Use-o somente em uma base nova ou depois de fazer backup.

Mais detalhes estão em [`backend/README.md`](backend/README.md).

### 4. Iniciar o front-end

Com a API em execução, abra outro terminal na pasta principal do projeto e execute:

```bash
npm run dev
```

O Vite informará o endereço local, normalmente `http://localhost:5173`.

Por padrão, o front-end chama a API em `http://localhost:3000`. Para usar outro endereço, configure `VITE_API_URL` no ambiente do Vite.

## Comandos disponíveis

| Comando | Para que serve |
|---|---|
| `npm run dev` | Inicia o front-end em modo de desenvolvimento. |
| `npm run server` | Inicia a API Express. |
| `npm run build` | Gera os arquivos para publicação. |
| `npm run preview` | Abre uma prévia da versão gerada. |
| `npm run lint` | Analisa o código com Oxlint. |

Os comandos da API relacionados ao banco devem ser executados dentro da pasta `backend`:

| Comando | Para que serve |
|---|---|
| `npm run db:generate` | Gera o Prisma Client. |
| `npm run db:migrate` | Aplica as migrações durante o desenvolvimento. |
| `npm run db:deploy` | Aplica as migrações já criadas. |
| `npm run db:seed` | Importa os dados iniciais. |
| `npm run db:studio` | Abre a interface do Prisma Studio. |

## Organização das pastas

```text
VALORA/
├── backend/
│   ├── prisma/       # Modelo, migrações e carga inicial
│   └── src/          # API Express e conexão com o banco
├── public/           # Arquivos públicos
└── src/
    ├── componentes/  # Elementos reutilizados e gráficos
    ├── paginas/      # Telas do sistema
    └── servicos/     # API, indicadores, Score e exportações
```

## Observações da versão atual

- A tela de login é demonstrativa. O sistema ainda não possui autenticação real nem proteção das rotas.
- O Score de Saúde é calculado no front-end a partir de todo o histórico de manutenções do equipamento. É um indicador baseado nos registros, não uma leitura de sensores ou um diagnóstico automático do hardware. A pontuação não é gravada no banco.
- O filtro de período da tela Analytics afeta os indicadores e a lista de manutenções exportada. O Score continua considerando o histórico completo do equipamento.
- A exportação para BI gera um arquivo `.xlsx` com abas de equipamentos, manutenções, setores, indicadores e filtros. Ela prepara os dados para importação; a conexão direta com o MyBI ainda depende de confirmar os formatos e opções disponíveis nessa ferramenta.

## Equipe

Projeto acadêmico desenvolvido para a disciplina **Gestão Ágil de Projetos**, em 2026.
