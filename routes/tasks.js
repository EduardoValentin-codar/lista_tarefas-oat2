const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET /tasks — listar todas as tarefas
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res
      .status(500)
      .json({ erro: "Erro ao buscar tarefas", detalhes: err.message });
  }
});

// GET /tasks/:id — buscar uma tarefa
router.get("/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ erro: "Tarefa não encontrada" });
    res.json(task);
  } catch (err) {
    res
      .status(500)
      .json({ erro: "Erro ao buscar tarefa", detalhes: err.message });
  }
});

// POST /tasks — criar tarefa
router.post("/", async (req, res) => {
  try {
    const task = new Task(req.body);
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res
      .status(400)
      .json({ erro: "Erro ao criar tarefa", detalhes: err.message });
  }
});

// PUT /tasks/:id — atualizar tarefa
router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ erro: "Tarefa não encontrada" });
    res.json(task);
  } catch (err) {
    res
      .status(400)
      .json({ erro: "Erro ao atualizar tarefa", detalhes: err.message });
  }
});

// DELETE /tasks/:id — deletar tarefa
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ erro: "Tarefa não encontrada" });
    res.json({ mensagem: "Tarefa deletada com sucesso" });
  } catch (err) {
    res
      .status(500)
      .json({ erro: "Erro ao deletar tarefa", detalhes: err.message });
  }
});

module.exports = router;
