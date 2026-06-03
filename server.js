const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express      = require('express');
const mongoose     = require('mongoose');
const cors         = require('cors');
const swaggerUi    = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Swagger ──────────────────────────────────────────────────────────────────
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API - Cadastro de Alunos',
      version: '1.0.0',
      description: 'API REST para cadastro de alunos com MongoDB — Disciplina: Desenvolvimento de APIs (SIS912) — Prof. Pedro Borges',
    },
    servers: [{ url: `http://localhost:${PORT}` }],
  },
  apis: ['./routes/*.js'],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
// ─────────────────────────────────────────────────────────────────────────────

// Middlewares
app.use(cors({ origin: "*" }));
app.use(express.json());

// Swagger UI
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Rotas
app.use('/alunos', require('./routes/alunos'));

// Rota raiz
app.get('/', (req, res) => {
  res.json({
    mensagem: 'API de Cadastro de Alunos funcionando!',
    docs: `http://localhost:${PORT}/docs`,
  });
});

// Conexão com MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Conectado ao MongoDB!');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
      console.log(`📄 Swagger docs em  http://localhost:${PORT}/docs`);
    });
  })
  .catch((err) => {
    console.error('❌ Erro ao conectar ao MongoDB:', err.message);
    process.exit(1);
  });
