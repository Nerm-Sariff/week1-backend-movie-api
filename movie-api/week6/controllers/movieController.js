import {
    findAll,
    findById,
    create,
    replace,
    update,
    remove
} from "../models/movieModel.js";

// GET all movies
export async function getMovies(req, res) {
    const movies = await findAll(req.query);
    res.status(200).json(movies);
}

// GET movie by ID
export async function getMovieById(req, res) {
    const movie = await findById(res.locals.movieId);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.status(200).json(movie);
}

// POST - create movie
export async function addMovie(req, res) {
    const newMovie = await create(req.body);

    res.location(`/movies/${newMovie.id}`)
        .status(201)
        .json(newMovie);
}

// PUT - replace movie
export async function replaceMovie(req, res) {
    const movie = await replace(res.locals.movieId, req.body);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.status(200).json(movie);
}

// PATCH - update selected fields
export async function updateMovie(req, res) {
    const movie = await update(res.locals.movieId, req.body);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.status(200).json(movie);
}

// DELETE movie
export async function deleteMovie(req, res) {
    const deleted = await remove(res.locals.movieId);

    if (!deleted) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.status(204).send();
}
