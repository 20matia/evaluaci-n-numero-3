
const mongoose = require('mongoose');

const proyectoSchema = new mongoose.Schema({
  usuario: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Usuario', 
    required: true 
  },
  nombre: { type: String, required: true },
  descripcion: { type: String },
  fechaInicio: { type: Date, default: Date.now },
  fechaFin: { type: Date },
  estado: { 
    type: String, 
    enum: ['pendiente', 'en progreso', 'completado', 'cancelado'], 
    default: 'pendiente' 
  },
  presupuesto: { type: Number, default: 0 },
  prioridad: { 
    type: String, 
    enum: ['baja', 'media', 'alta'], 
    default: 'media' 
  },
  categoria: { type: String },
  avance: { type: Number, min: 0, max: 100, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Proyecto', proyectoSchema);
