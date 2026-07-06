
const Proyecto = require('../models/Proyecto');
const mongoose = require('mongoose');

exports.crearProyecto = async (req, res) => {
  try {
    const nuevoProyecto = new Proyecto(req.body);
    await nuevoProyecto.save();
    res.status(201).json(nuevoProyecto);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.obtenerProyectos = async (req, res) => {
  try {
    // Implementación de agregación mediante $lookup para obtener info del usuario
    const proyectos = await Proyecto.aggregate([
      {
        $lookup: {
          from: 'usuarios', // nombre de la colección en MongoDB
          localField: 'usuario',
          foreignField: '_id',
          as: 'usuarioInfo'
        }
      },
      {
        $unwind: '$usuarioInfo' // Descomponer el array de usuarioInfo
      }
    ]);
    res.json(proyectos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
