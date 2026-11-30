import express from "express";

import {
    getMovies,
    getMovieById,
    addMovie,
    replaceMovie,
    updateMovie,
    deleteMovie
} from "../controllers/movieController.js";

import { validateMovieId } from "../middleware/validateMovieId.js";

import { validateMovie } from "../middleware/validateMovie.js";

import {
    createMovieSchema,
    replaceMovieSchema,
    updateMovieSchema
} from "../validation/movieValidation.js";

const router = express.Router();

// GET all movies
router.get("/", getMovies);

// GET movie by ID
router.get("/:id", validateMovieId, getMovieById);

// POST - create movie
router.post(
    "/",
    validateMovie(createMovieSchema),
    addMovie
);

// PUT - replace movie
router.put(
    "/:id",
    validateMovieId,
    validateMovie(replaceMovieSchema),
    replaceMovie
);

// PATCH - partially update movie
router.patch(
    "/:id",
    validateMovieId,
    validateMovie(updateMovieSchema),
    updateMovie
);

// DELETE movie
router.delete("/:id", validateMovieId, deleteMovie);

export default router;
