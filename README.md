# 📋 CRUD de Tarefas — Node.js + MongoDB

Projeto fullstack de gerenciamento de tarefas com Express, Mongoose e frontend em HTML/CSS/JS puro.

---

## 📁 Estrutura

```
crud-tasks/
├── backend/
│   ├── models/
│   │   └── Task.js        # Schema Mongoose
│   ├── routes/
│   │   └── tasks.js       # Rotas CRUD
│   ├── server.js          # Servidor Express
│   ├── .env               # Variáveis de ambiente
│   └── package.json
└── frontend/
    └── index.html         # Interface completa
```

---

## ⚙️ Como rodar

### 1. Backend

```bash
cd backend
npm install
```

Edite o arquivo `.env` com sua string de conexão do MongoDB Atlas:

```
MONGO_URI=mongodb+srv://<usuario>:<senha>@<cluster>.mongodb.net/crud-tasks
PORT=3000
```

Inicie o servidor:

```bash
npm start
# ou com hot-reload (Node 18+):
npm run dev
```

### 2. Frontend

Basta abrir o arquivo `frontend/index.html` no navegador.
O frontend se conecta automaticamente em `http://localhost:3000`.

---

## 🔗 Endpoints da API

| Método | Rota          | Descrição              |
|--------|---------------|------------------------|
| GET    | /tasks        | Listar todas as tarefas |
| GET    | /tasks/:id    | Buscar uma tarefa       |
| POST   | /tasks        | Criar tarefa            |
| PUT    | /tasks/:id    | Atualizar tarefa        |
| DELETE | /tasks/:id    | Deletar tarefa          |

### Exemplo de body (POST/PUT)

```json
{
  "titulo": "Estudar Mongoose",
  "descricao": "Ver documentação e fazer exercícios",
  "status": "pendente",
  "prioridade": "alta"
}
```

### Valores aceitos

- **status**: `pendente` | `em_andamento` | `concluida`
- **prioridade**: `baixa` | `media` | `alta`
