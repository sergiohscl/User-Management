# 👤 Gerenciamento de Usuários — Vue + Vite

Frontend do projeto **Gerenciamento de Usuários**, migrado para **Vue 3 + Vite**, com **autenticação**, rotas protegidas (Private/Admin) e UI padronizada com componentes reutilizáveis.

---

## 🔗 Repositórios

- 🐍🔗 Backend: https://github.com/sergiohscl/Gerenciamento_Usuarios/tree/main/backend
- 🎨⚡ Frontend: https://github.com/seu-usuario/seu-frontend

---

## ✨ Destaques

- 🧩 **Componentes reutilizáveis** (BaseButton, BaseCard, BaseInput, BaseLabel, BaseAvatar…)
- ✅ **Validação com Zod** (login/registro com mensagens claras)
- 🔔 **Toasts com vue-sonner** (feedback rápido de sucesso/erro)
- 🧭 **Vue Router** com guard **PrivateRoute** e **AdminRoute** (check server-side)
- 🧠 **Pinia** para estado de autenticação (token/user)
- 🎨 **TailwindCSS** para estilos e layout responsivo
- 🔌 **Axios** com interceptors para injetar token e tratar 401

---

## 🧱 Tecnologias

- 🟩 Vue 3 + Vite
- 🧭 Vue Router
- 🧠 Pinia
- ✅ Zod
- 🔔 vue-sonner
- 🌬️ TailwindCSS
- 🔌 Axios

---

## 📦 Pré-requisitos

- Node.js 18+ (recomendado 20+)
- npm (ou pnpm/yarn)
- (Opcional) Docker + Docker Compose

---

## 🔧 Variáveis de ambiente (.env)

Crie um arquivo `.env` na raiz do **frontend**:

```env
VITE_API_BASE_URL=http://localhost:8000/api/v1
VITE_GOOGLE_CLIENT_ID=SEU_CLIENT_ID_AQUI
```

## 🧪 Rodando local (sem Docker)
1) Clonar o projeto
```bash
git clone <URL_DO_REPOSITORIO>
cd <PASTA_DO_PROJETO>
```
2) Instalar dependências
```bash
npm install
```
3) Rodar em modo desenvolvimento
```bash
npm run dev
```
Acesse:

🌐 Frontend: http://localhost:5173

## 🐳 Rodando com Docker (DEV)
Na pasta onde está seu docker-compose.yml do frontend:
```bash
docker compose up -d --build
```
Parar containers:
```bash
docker compose down
```
🔐 Rotas do app

✅ /login — Login

✅ /me — Perfil (rota privada)

🛡️ /admin/users — Listar usuários (rota admin: validação server-side)

🛡️ /auth/register — Registrar usuário (rota admin)

🚫 /forbidden — Acesso negado

🛡️ AdminRoute: valida permissão chamando o endpoint do backend e redireciona para /forbidden em caso de 403.

## Tele Login
    email: admin@admin.com
    senha: admin123

---
## 📄 Licença

Este projeto está sob a licença MIT.  
Sinta-se livre para usar, modificar e contribuir.
---

—
👨‍💻 Desenvolvido por Sergio Henrique  
🚀 Vue • Django • JWT • Docker