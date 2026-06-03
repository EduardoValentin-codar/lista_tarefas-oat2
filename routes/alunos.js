const express = require('express');
const router  = express.Router();
const Aluno   = require('../models/Aluno');

/**
 * @swagger
 * components:
 *   schemas:
 *     Aluno:
 *       type: object
 *       required:
 *         - nome
 *         - matricula
 *         - email
 *         - curso
 *         - periodo
 *         - dataNascimento
 *       properties:
 *         _id:
 *           type: string
 *           description: ID gerado automaticamente pelo MongoDB
 *           example: "664f1a2b3c4d5e6f7a8b9c0d"
 *         nome:
 *           type: string
 *           example: "Eduardo Valentim"
 *         matricula:
 *           type: string
 *           example: "SI2024001"
 *         email:
 *           type: string
 *           example: "eduardo@email.com"
 *         curso:
 *           type: string
 *           example: "Sistemas de Informação"
 *         periodo:
 *           type: integer
 *           minimum: 1
 *           maximum: 10
 *           example: 4
 *         dataNascimento:
 *           type: string
 *           format: date
 *           example: "2002-05-14"
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     AlunoInput:
 *       type: object
 *       required:
 *         - nome
 *         - matricula
 *         - email
 *         - curso
 *         - periodo
 *         - dataNascimento
 *       properties:
 *         nome:
 *           type: string
 *           example: "Eduardo Valentim"
 *         matricula:
 *           type: string
 *           example: "SI2024001"
 *         email:
 *           type: string
 *           example: "eduardo@email.com"
 *         curso:
 *           type: string
 *           example: "Sistemas de Informação"
 *         periodo:
 *           type: integer
 *           minimum: 1
 *           maximum: 10
 *           example: 4
 *         dataNascimento:
 *           type: string
 *           format: date
 *           example: "2002-05-14"
 */

/**
 * @swagger
 * /alunos:
 *   get:
 *     summary: Listar todos os alunos
 *     tags: [Alunos]
 *     responses:
 *       200:
 *         description: Lista de alunos retornada com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Aluno'
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/', async (req, res) => {
  try {
    const alunos = await Aluno.find().sort({ nome: 1 });
    res.json(alunos);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar alunos', detalhes: err.message });
  }
});

/**
 * @swagger
 * /alunos/{id}:
 *   get:
 *     summary: Buscar um aluno pelo ID
 *     tags: [Alunos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do aluno
 *         example: "664f1a2b3c4d5e6f7a8b9c0d"
 *     responses:
 *       200:
 *         description: Aluno encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Aluno'
 *       404:
 *         description: Aluno não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.get('/:id', async (req, res) => {
  try {
    const aluno = await Aluno.findById(req.params.id);
    if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });
    res.json(aluno);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar aluno', detalhes: err.message });
  }
});

/**
 * @swagger
 * /alunos:
 *   post:
 *     summary: Cadastrar um novo aluno
 *     tags: [Alunos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlunoInput'
 *           example:
 *             nome: "Eduardo Valentim"
 *             matricula: "SI2024001"
 *             email: "eduardo@email.com"
 *             curso: "Sistemas de Informação"
 *             periodo: 4
 *             dataNascimento: "2002-05-14"
 *     responses:
 *       201:
 *         description: Aluno cadastrado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Aluno'
 *       400:
 *         description: Dados inválidos ou matrícula/email já cadastrado
 */
router.post('/', async (req, res) => {
  try {
    const aluno = new Aluno(req.body);
    await aluno.save();
    res.status(201).json(aluno);
  } catch (err) {
    res.status(400).json({ erro: 'Erro ao cadastrar aluno', detalhes: err.message });
  }
});

/**
 * @swagger
 * /alunos/{id}:
 *   put:
 *     summary: Atualizar dados de um aluno
 *     tags: [Alunos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do aluno
 *         example: "664f1a2b3c4d5e6f7a8b9c0d"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AlunoInput'
 *           example:
 *             periodo: 5
 *             email: "eduardo.novo@email.com"
 *     responses:
 *       200:
 *         description: Aluno atualizado com sucesso
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Aluno'
 *       404:
 *         description: Aluno não encontrado
 *       400:
 *         description: Dados inválidos
 */
router.put('/:id', async (req, res) => {
  try {
    const aluno = await Aluno.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });
    res.json(aluno);
  } catch (err) {
    res.status(400).json({ erro: 'Erro ao atualizar aluno', detalhes: err.message });
  }
});

/**
 * @swagger
 * /alunos/{id}:
 *   delete:
 *     summary: Remover um aluno
 *     tags: [Alunos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID do aluno
 *         example: "664f1a2b3c4d5e6f7a8b9c0d"
 *     responses:
 *       200:
 *         description: Aluno removido com sucesso
 *         content:
 *           application/json:
 *             example:
 *               mensagem: "Aluno removido com sucesso"
 *       404:
 *         description: Aluno não encontrado
 *       500:
 *         description: Erro interno do servidor
 */
router.delete('/:id', async (req, res) => {
  try {
    const aluno = await Aluno.findByIdAndDelete(req.params.id);
    if (!aluno) return res.status(404).json({ erro: 'Aluno não encontrado' });
    res.json({ mensagem: 'Aluno removido com sucesso' });
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao remover aluno', detalhes: err.message });
  }
});

module.exports = router;
