export const authorizeAdmin = (req, res, next) => {
    // Check whether the authenticated user is an admin
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Access denied. Admin only."
        });
    }

    next();
};