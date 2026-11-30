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
    try {
        const movies = await findAll(req.query);

        res.status(200).json(movies);
    } catch (error) {
        console.error("GET all movies error:", error);

        res.status(500).json({
            message: "Failed to retrieve movies"
        });
    }
}

// GET one movie by ID
export async function getMovieById(req, res) {
    try {
        const movie = await findById(req.params.id);

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.status(200).json(movie);
    } catch (error) {
        console.error("GET movie error:", error);

        res.status(500).json({
            message: "Failed to retrieve movie"
        });
    }
}

// POST - create a new movie
export async function addMovie(req, res) {
    try {
        const { title, year } = req.body;

        if (!title || year === undefined) {
            return res.status(400).json({
                message: "Title and year are required"
            });
        }

        const newMovie = await create({
            title,
            year
        });

        res.location(`/movies/${newMovie.id}`)
            .status(201)
            .json(newMovie);

    } catch (error) {
        console.error("POST movie error:", error);

        res.status(500).json({
            message: "Failed to create movie"
        });
    }
}

// PUT - replace an existing movie
export async function replaceMovie(req, res) {
    try {
        const { title, year } = req.body;

        if (!title || year === undefined) {
            return res.status(400).json({
                message: "Title and year are required"
            });
        }

        const movie = await replace(req.params.id, {
            title,
            year
        });

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.status(200).json(movie);

    } catch (error) {
        console.error("PUT movie error:", error);

        res.status(500).json({
            message: "Failed to replace movie"
        });
    }
}

// PATCH - update selected movie fields
export async function updateMovie(req, res) {
    try {
        const { title, year } = req.body;

        const updates = {};

        if (title !== undefined) {
            updates.title = title;
        }

        if (year !== undefined) {
            updates.year = year;
        }

        const movie = await update(req.params.id, updates);

        if (!movie) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.status(200).json(movie);

    } catch (error) {
        console.error("PATCH movie error:", error);

        res.status(500).json({
            message: "Failed to update movie"
        });
    }
}

// DELETE a movie
export async function deleteMovie(req, res) {
    try {
        const deleted = await remove(req.params.id);

        if (!deleted) {
            return res.status(404).json({
                message: "Movie not found"
            });
        }

        res.status(204).send();

    } catch (error) {
        console.error("DELETE movie error:", error);

        res.status(500).json({
            message: "Failed to delete movie"
        });
    }
}
