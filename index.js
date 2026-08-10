const express = require('express');
const connect = require('./utils/db.js');
const moviesRouter = require('./routes/movies.routes');

const server = express();

server.use(express.json());

connect();

server.use('/movies', moviesRouter);

server.use((req, res) => {
    return res.status(404).json({ message: 'Ruta no encontrada' });
});

server.listen(8080, () => {
    console.log(`Servidor levantado en http://localhost:8080`);
});