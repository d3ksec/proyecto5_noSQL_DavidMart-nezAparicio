// Importamos express
const express = require('express');
// Importamos nuestra función de conexión con la DB (mantenemos tu ruta actual)
const connect = require('./utils/db.js');
// Importamos el router de las películas (mantenemos tu ruta actual)
const moviesRouter = require('./routes/movies.routes');

// Creamos nuestro servidor express
const server = express();

// Parseamos mediante el servidor para poder trabajar con JSON
server.use(express.json());

// Nos conectamos a la base de datos
connect();

// Rutas con el prefijo aplicado, igual que el ejemplo de clase
server.use('/movies', moviesRouter);

// Definimos una ruta global no encontrada (404)
server.use((req, res) => {
    return res.status(404).json({ message: 'Ruta no encontrada' });
});

// Levantamos el servidor
server.listen(8080, () => {
    console.log(`Servidor levantado en http://localhost:8080`);
});