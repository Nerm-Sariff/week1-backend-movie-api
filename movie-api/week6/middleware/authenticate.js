import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.js";

// Authenticate requests using JWT
export const authenticate = (req, res, next) => {
    try {
        // Read Authorization header
        const authHeader = req.headers.authorization;

        // Check whether the header exists
        if (!authHeader) {
            return res.status(401).json({
                message: "Authorization token is required"
            });
        }

        // Check Bearer token format
        const [scheme, token] = authHeader.split(" ");

        if (scheme !== "Bearer" || !token) {
            return res.status(401).json({
                message: "Invalid authorization format. Use Bearer token"
            });
        }

        // Verify JWT
        const decoded = jwt.verify(token, jwtConfig.secret);

        // Store authenticated user information
        req.user = decoded;

        // Continue to the next middleware or controller
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};