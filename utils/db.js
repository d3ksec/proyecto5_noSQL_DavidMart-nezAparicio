const mongoose = require('mongoose');

const urlDb = 'mongodb://localhost:27017/proyecto-basico-express-movies'

const connect = async () => {
    try {
        await mongoose.connect(urlDb);
        console.log(`Conectado correctamente a la base de datos en ${urlDb}`);
    }catch(error) {
        console.error('Error al conectase a la base de datos', error.message)
    };
};

module.exports = connect;