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
import { authenticate } from "../middleware/authenticate.js";
import { authorizeAdmin } from "../middleware/authorizeAdmin.js";

import {
    createMovieSchema,
    replaceMovieSchema,
    updateMovieSchema
} from "../validation/movieValidation.js";

const router = express.Router();

// GET all movies - Public
router.get("/", getMovies);

// GET movie by ID - Public
router.get("/:id", validateMovieId, getMovieById);

// POST - create movie (Logged-in users)
router.post(
    "/",
    authenticate,
    validateMovie(createMovieSchema),
    addMovie
);

// PUT - replace movie (Logged-in users)
router.put(
    "/:id",
    authenticate,
    validateMovieId,
    validateMovie(replaceMovieSchema),
    replaceMovie
);

// PATCH - partially update movie (Logged-in users)
router.patch(
    "/:id",
    authenticate,
    validateMovieId,
    validateMovie(updateMovieSchema),
    updateMovie
);

// DELETE movie (Admin only)
router.delete(
    "/:id",
    authenticate,
    authorizeAdmin,
    validateMovieId,
    deleteMovie
);

export default router;