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

const router = express.Router();

// GET all movies
router.get("/", getMovies);

// GET movie by ID
router.get("/:id", validateMovieId, getMovieById);

// CREATE movie
router.post("/", addMovie);

// REPLACE movie
router.put("/:id", replaceMovie);

// PARTIAL UPDATE movie
router.patch("/:id", updateMovie);

// DELETE movie
router.delete("/:id", validateMovieId, deleteMovie);

export default router;
