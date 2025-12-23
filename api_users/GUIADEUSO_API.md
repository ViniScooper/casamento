
# Guia da API de Usuários (Backend)

Este backend gerencia os convidados e o acesso ao site do casamento.

---

## 1. Como Iniciar o Servidor

Para rodar o backend, abra o terminal na pasta `api_users` e execute:

```bash
node server.js
```

Se tudo der certo, você verá a mensagem:  
`Servidor rodando na porta 3000`

---

## 2. Banco de Dados (MongoDB + Prisma)

O projeto usa o **Prisma** para se comunicar com o MongoDB.

### Visualizar Dados (Interface Gráfica)
Você pode ver, editar e criar usuários direto pelo navegador sem usar código.

Execute no terminal:
```bash
npx prisma studio
```
Isso abrirá uma página em `http://localhost:5555` com todos os seus dados.

### Atualizar o Banco de Dados
Se você mudar o arquivo `prisma/schema.prisma` (ex: adicionar um novo campo), precisa rodar:
```bash
npx prisma generate
```

---

## 3. Endpoints (Rotas da API)

Base URL: `http://localhost:3000`

### 🟢 Login (Usado no site)
Verifica se a senha do convite existe.
- **Rota:** `POST /login`
- **Body (JSON):**
  ```json
  {
    "password": "GUEST2025"
  }
  ```

### 🔵 Criar Usuário (Convidado)
- **Rota:** `POST /usuarios`
- **Body (JSON):**
  ```json
  {
    "email": "joao@email.com",
    "name": "João da Silva",
    "age": "30",
    "password": "SENHA_DO_CONVITE"
  }
  ```

### 🟡 Listar Usuários
- **Rota:** `GET /usuarios`
- **Filtros (Opcionais):** `?name=João` ou `?email=joao@email.com`

### 🟠 Atualizar Usuário
- **Rota:** `PUT /usuarios/:id`
- **Exemplo:** `http://localhost:3000/usuarios/65a1b2c3d4e5...`

### 🔴 Deletar Usuário
- **Rota:** `DELETE /usuarios/:id`

---

## 4. Dicas Úteis

- **Erro de Porta em Uso:** Se der erro `EADDRINUSE ::3000`, significa que o servidor já está rodando. Tente fechar o terminal ou procurar o processo node e encerrar.
- **Configuração (.env):** A conexão com o banco fica no arquivo `.env`. Se mudar de banco, atualize a `DATABASE_URL` lá.
