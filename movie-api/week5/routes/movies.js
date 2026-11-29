import express from "express";

const router = express.Router();

// Movie data
let movies = [
    {
        id: 1,
        title: "Inception",
        director: "Christopher Nolan",
        year: 2010
    },
    {
        id: 2,
        title: "The Matrix",
        director: "Lana Wachowski and Lilly Wachowski",
        year: 1999
    },
    {
        id: 3,
        title: "Parasite",
        director: "Bong Joon-ho",
        year: 2019
    }
];

// GET all movies
router.get("/", (req, res) => {
    res.json(movies);
});

// GET one movie by ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);
    const movie = movies.find(m => m.id === id);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    res.json(movie);
});

// POST a new movie
router.post("/", (req, res) => {
    const { title, director, year } = req.body;

    if (!title || !director || !year) {
        return res.status(400).json({
            message: "Title, director and year are required"
        });
    }

    const newMovie = {
        id: movies.length
            ? Math.max(...movies.map(m => m.id)) + 1
            : 1,
        title,
        director,
        year
    };

    movies.push(newMovie);

    res.status(201).json(newMovie);
});

// PUT - replace an existing movie
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = movies.findIndex(m => m.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    const { title, director, year } = req.body;

    if (!title || !director || !year) {
        return res.status(400).json({
            message: "Title, director and year are required"
        });
    }

    movies[index] = {
        id,
        title,
        director,
        year
    };

    res.json(movies[index]);
});

// PATCH - update selected movie fields
router.patch("/:id", (req, res) => {
    const id = Number(req.params.id);
    const movie = movies.find(m => m.id === id);

    if (!movie) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    const { title, director, year } = req.body;

    if (title !== undefined) movie.title = title;
    if (director !== undefined) movie.director = director;
    if (year !== undefined) movie.year = year;

    res.json(movie);
});

// DELETE a movie
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = movies.findIndex(m => m.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Movie not found"
        });
    }

    movies.splice(index, 1);

    res.json({
        message: "Movie deleted"
    });
});

export default router;
