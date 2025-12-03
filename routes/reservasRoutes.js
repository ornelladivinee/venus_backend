// routes/reservasRoutes.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/reservasController');

router.get('/', ctrl.getReservas);         // GET /reservas
router.get('/:id', ctrl.getReservaById);  // GET /reservas/:id
router.post('/', ctrl.addReserva);        // POST /reservas
router.delete('/:id', ctrl.deleteReserva);// DELETE /reservas/:id

module.exports = router;
