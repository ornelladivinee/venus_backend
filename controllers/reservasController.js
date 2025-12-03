// controllers/reservasController.js
// Controlador de reservas mejorado:
// - Lectura/escritura con 'utf8'
// - Genera ID como maxId + 1 (no Date.now())
// - Validaciones básicas
// - Respuestas HTTP apropiadas
// - Manejo de errores

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/reservas.json');

// Helper: leer archivo JSON (sincrónico y con utf8)
function readData() {
  const raw = fs.readFileSync(dataPath, 'utf8');
  return JSON.parse(raw);
}

// Helper: escribir archivo JSON (sincrónico)
function writeData(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf8');
}

// GET /reservas -> listar todas las reservas
const getReservas = (req, res) => {
  try {
    const reservas = readData();
    res.status(200).json(reservas);
  } catch (err) {
    console.error('Error leyendo reservas:', err);
    res.status(500).json({ message: 'Error interno al leer reservas' });
  }
};

// GET /reservas/:id -> obtener reserva por id
const getReservaById = (req, res) => {
  try {
    const id = Number(req.params.id);
    const reservas = readData();
    const reserva = reservas.find(r => Number(r.id) === id);
    if (!reserva) return res.status(404).json({ message: 'Reserva no encontrada' });
    res.status(200).json(reserva);
  } catch (err) {
    console.error('Error en getReservaById:', err);
    res.status(500).json({ message: 'Error interno' });
  }
};

// POST /reservas -> crear nueva reserva
const addReserva = (req, res) => {
  try {
    const { profesionalNombre, especialidad, fecha, hora, estado } = req.body;

    // Validación básica
    if (!profesionalNombre || !fecha || !hora) {
      return res.status(400).json({ message: 'Faltan campos obligatorios: profesionalNombre, fecha, hora' });
    }

    const reservas = readData();

    // Generar ID como maxId + 1 (asegura enteros consecutivos)
    const maxId = reservas.length ? Math.max(...reservas.map(r => Number(r.id))) : 0;
    const newId = maxId + 1;

    const nueva = {
      id: newId,
      profesionalNombre: String(profesionalNombre),
      especialidad: especialidad || '',
      fecha: String(fecha),
      hora: String(hora),
      estado: estado || 'Pendiente'
    };

    reservas.push(nueva);
    writeData(reservas);

    // Devuelve 201 Created con el recurso creado
    res.status(201).json({ message: 'Reserva agregada', reserva: nueva });
  } catch (err) {
    console.error('Error agregando reserva:', err);
    res.status(500).json({ message: 'Error interno al agregar reserva' });
  }
};

// DELETE /reservas/:id -> eliminar reserva por id
const deleteReserva = (req, res) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: 'ID inválido' });

    const reservas = readData();
    const index = reservas.findIndex(r => Number(r.id) === id);

    if (index === -1) return res.status(404).json({ message: 'Reserva no encontrada' });

    const [deleted] = reservas.splice(index, 1); // elemento eliminado
    writeData(reservas);

    res.status(200).json({ message: 'Reserva eliminada', reserva: deleted });
  } catch (err) {
    console.error('Error eliminando reserva:', err);
    res.status(500).json({ message: 'Error interno al eliminar reserva' });
  }
};

module.exports = {
  getReservas,
  getReservaById,
  addReserva,
  deleteReserva
};
