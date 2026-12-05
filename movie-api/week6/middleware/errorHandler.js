export function errorHandler(err, req, res, next) {
    console.error("Application error:", err);

    const statusCode = err.status || err.statusCode || 500;

    res.status(statusCode).json({
        message: statusCode === 500
            ? "Internal server error"
            : err.message
    });
}
