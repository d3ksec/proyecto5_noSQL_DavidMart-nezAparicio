const express = require('express');
const Movie = require('../models/Movie');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const movies = await Movie.find();
        return res.status(200).json(movies)
    } catch (err) {
        return res.status(500).json({ error: 'Error al obtener las películas', detalle: err });
    }
});

router.get('/id/:id', async (req, res) => {
    const id = req.params.id;
    try {
        const movie = await Movie.findById(id);
        if (movie) {
            return res.status(200).json(movie);
        } else {
            return res.status(404).json('No se ha encontrado ninguna película con este id');
        }
    } catch (err) {
        return res.status(500).json({ error: 'Error al obtener la película por id', detalle: err });
    }
});

router.get('/title/:title', async (req, res) => {
    const { title } = req.params;

    try {
        const movieByTitle = await Movie.find({ title });
        return res.status(200).json(movieByTitle);
    } catch (err) {
        return res.status(500).json({ error: 'Error al buscar la película por título', detalle: err });
    }
});

router.get('/genre/:genre', async (req, res) => {
    const { genre } = req.params;

    try {
        const movieByGenre = await Movie.find({ genre });
        return res.status(200).json(movieByGenre);
    } catch (err) {
        return res.status(500).json({ error: 'Error al buscar películas por género', detalle: err });
    }
});

router.get('/year/:year', async (req, res) => {
    const { year } = req.params;

    try {
        const movieByYear = await Movie.find({ year: { $gt: year } });
        return res.status(200).json(movieByYear);
    } catch (err) {
        return res.status(500).json({ error: 'Error al buscar películas por año', detalle: err });
    }
});

router.post('/', async (req, res) => {
    try {
        const newMovie = new Movie(req.body);
        const createdMovie = await newMovie.save();
        return res.status(201).json(createdMovie);
    } catch (err) {
        return res.status(500).json({ error: 'Error al crear la película', detalle: err });
    }
});

router.put('/id/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedMovie = await Movie.findByIdAndUpdate(id, req.body, { new: true });
        
        if (!updatedMovie) {
            return res.status(404).json({ error: 'No se ha encontrado la película para actualizar' });
        }
        
        return res.status(200).json(updatedMovie);
    } catch (err) {
        return res.status(500).json({ error: 'Error al modificar la película', detalle: err });
    }
});

router.delete('/id/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deletedMovie = await Movie.findByIdAndDelete(id);
        
        if (!deletedMovie) {
            return res.status(404).json({ error: 'No se ha encontrado la película para eliminar' });
        }
        
        return res.status(200).json({ mensaje: 'Película eliminada con éxito', película: deletedMovie });
    } catch (err) {
        return res.status(500).json({ error: 'Error al eliminar la película', detalle: err });
    }
});

module.exports = router;