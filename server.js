// server.js
const express = require('express');
const cors = require('cors');
const reservasRoutes = require('./routes/reservasRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/reservas', reservasRoutes);

app.get('/', (req, res) => res.json({ message: 'Microservicio Venus - Reservas funcionando' }));

app.listen(PORT, () => {
  console.log(`Microservicio de Reservas corriendo en puerto ${PORT}`);
});
