const mongoose = require('mongoose');

const alunoSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'O nome é obrigatório'],
    trim: true,
  },
  matricula: {
    type: String,
    required: [true, 'A matrícula é obrigatória'],
    unique: true,
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'O email é obrigatório'],
    unique: true,
    trim: true,
    lowercase: true,
  },
  curso: {
    type: String,
    required: [true, 'O curso é obrigatório'],
    trim: true,
  },
  periodo: {
    type: Number,
    required: [true, 'O período é obrigatório'],
    min: [1, 'Período mínimo é 1'],
    max: [10, 'Período máximo é 10'],
  },
  dataNascimento: {
    type: Date,
    required: [true, 'A data de nascimento é obrigatória'],
  },
}, { timestamps: true });

module.exports = mongoose.model('Aluno', alunoSchema);
