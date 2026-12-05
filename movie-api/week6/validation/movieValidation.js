import Joi from "joi";

// Maximum allowed year: current year + 5
const maximumYear = new Date().getFullYear() + 5;

// Shared field validation rules
const movieFields = {
    title: Joi.string()
        .trim()
        .min(1)
        .max(255),

    director: Joi.string()
        .trim()
        .min(1)
        .max(255),

    year: Joi.number()
        .integer()
        .min(1888)
        .max(maximumYear)
};

// POST schema: all fields required
export const createMovieSchema = Joi.object({
    title: movieFields.title.required(),
    director: movieFields.director.required(),
    year: movieFields.year.required()
}).unknown(false);

// PUT schema: all fields required
export const replaceMovieSchema = Joi.object({
    title: movieFields.title.required(),
    director: movieFields.director.required(),
    year: movieFields.year.required()
}).unknown(false);

// PATCH schema: fields optional, at least one required
export const updateMovieSchema = Joi.object({
    title: movieFields.title,
    director: movieFields.director,
    year: movieFields.year
})
    .min(1)
    .unknown(false);
