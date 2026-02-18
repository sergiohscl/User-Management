# 🚀 Gerenciamento de Usuários - Fullstack

Projeto Fullstack para gerenciamento de usuários com:

-   🟢 **Backend:** Node.js + Express + Prisma + PostgreSQL
-   🔵 **Frontend:** Vue 3 + TypeScript + Vite + Tailwind
-   🔐 Autenticação com JWT
-   🔑 Controle de acesso por Super Usuário
-   🐳 Docker + Docker Compose
-   📄 Swagger para documentação da API

------------------------------------------------------------------------

# 🖥️ Backend (Node.js + Express + Prisma)

## 📦 Tecnologias

-   Node.js 22
-   Express 5
-   Prisma ORM
-   PostgreSQL
-   JWT (Access + Refresh Token)
-   Zod (validação)
-   Multer (upload de avatar)
-   Swagger UI

------------------------------------------------------------------------

## ⚙️ Configuração do Backend

### 1️⃣ Clonar o projeto

``` bash
git clone <SEU_REPOSITORIO>
cd backend-node
```

### 2️⃣ Criar arquivo `.env`

Copie:

``` bash
cp .env.example .env
```

Configure as variáveis:

``` env
DB_NAME=dbnode
DB_USER=postgres
DB_PASSWORD=postgres
DATABASE_URL=postgresql://postgres:postgres@db:5432/dbnode?schema=public

JWT_ACCESS_SECRET=access_secret
JWT_REFRESH_SECRET=refresh_secret
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

CORS_ORIGIN=http://localhost:5173
UPLOAD_DIR=uploads
```

------------------------------------------------------------------------

## 🐳 Rodando com Docker

``` bash
docker compose up -d --build
```

A API ficará disponível em:

👉 http://localhost:8000\
👉 Swagger: http://localhost:8000/swagger

------------------------------------------------------------------------

## 🌱 Seed (Usuário Admin)

O sistema cria automaticamente um usuário admin via seed:

``` bash
npm run seed
```

Usuário padrão:

-   📧 admin@admin.com\
-   🔑 admin123

------------------------------------------------------------------------

# 🎨 Frontend (Vue 3 + Vite)

## 📦 Tecnologias

-   Vue 3
-   TypeScript
-   Vue Router
-   Axios
-   TailwindCSS
-   Vue Sonner (toast)
-   Componentes reutilizáveis (BaseCard, BaseButton, etc.)

------------------------------------------------------------------------

## ⚙️ Configuração do Frontend

### 1️⃣ Instalar dependências

``` bash
npm install
```

### 2️⃣ Criar `.env`

``` env
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

### 3️⃣ Rodar projeto

``` bash
npm run dev
```

Frontend disponível em:

👉 http://localhost:5173

------------------------------------------------------------------------

# 🔐 Funcionalidades

-   ✅ Registro de usuário (apenas SuperUser)
-   ✅ Login com JWT
-   ✅ Login com Google
-   ✅ Listagem paginada de usuários
-   ✅ Deleção de usuário (Admin)
-   ✅ Upload de avatar
-   ✅ Proteção de rotas por middleware

------------------------------------------------------------------------

# 🗂️ Estrutura do Backend

    src/
     ├── config/
     ├── lib/
     ├── middlewares/
     ├── modules/
     │    └── accounts/
     │         ├── controllers/
     │         ├── services/
     │         ├── validators/
     │         └── models/
     ├── routes.ts
     └── server.ts

------------------------------------------------------------------------

# 🛡️ Segurança

-   Tokens JWT com Access + Refresh
-   Middleware `auth`
-   Middleware `isSuperUser`
-   Hash de senha com bcrypt
-   Validação com Zod
-   Helmet para headers seguros

------------------------------------------------------------------------

# 🧠 Arquitetura

Backend estruturado em camadas:

-   Controller → recebe requisição
-   Service → regra de negócio
-   Prisma → acesso ao banco
-   Middlewares → autenticação e autorização

Frontend estruturado com:

-   Serviços HTTP centralizados
-   Componentes reutilizáveis
-   Controle de estado local com `ref` e `computed`

------------------------------------------------------------------------

# 👨‍💻 Autor

Projeto desenvolvido para estudo e evolução em arquitetura Fullstack
moderna com:

-   Docker
-   Prisma
-   JWT
-   Vue 3
-   TypeScript

------------------------------------------------------------------------

# 📌 Próximos passos

-   📊 Dashboard
-   🔎 Filtros e busca
-   📧 Recuperação de senha
-   🔐 Refresh token via cookie httpOnly

------------------------------------------------------------------------

💡 Projeto ideal para base de sistemas administrativos modernos.
