export function validateMovieId(req, res, next) {
    const id = Number(req.params.id);

    // Check whether ID is a positive integer
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "Invalid movie ID. ID must be a positive integer."
        });
    }

    // Store validated numeric ID
    res.locals.movieId = id;

    next();
}
