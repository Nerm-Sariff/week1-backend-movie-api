export function validateMovie(schema) {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: false
        });

        // Return all validation errors
        if (error) {
            return res.status(400).json({
                message: "Validation failed",
                errors: error.details.map(detail => detail.message)
            });
        }

        // Store validated and normalized data
        req.body = value;

        // Continue to Controller
        next();
    };
}
