import bcrypt from "bcrypt";
import { findUserByEmail, createUser } from "../models/userModel.js";
import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.js";

// Register a new user
export const registerUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Check whether the email already exists
        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        // Hash the password
        const passwordHash = await bcrypt.hash(password, 10);

        // Create the user in the database
        const newUser = await createUser(email, passwordHash);

        return res.status(201).json({
            message: "User registered successfully",
            user: newUser
        });

    } catch (error) {
        next(error);
    }
};

// Login an existing user
export const loginUser = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // Check required fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        // Find user in the database
        const user = await findUserByEmail(email);

        // Reject if user does not exist
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Compare provided password with stored hash
        const passwordMatches = await bcrypt.compare(
            password,
            user.password_hash
        );

        // Reject incorrect password
        if (!passwordMatches) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Create JWT payload
        const payload = {
            id: user.id,
            email: user.email,
            role: user.role
        };

        // Sign the JWT
        const token = jwt.sign(
            payload,
            jwtConfig.secret,
            {
                expiresIn: jwtConfig.expiresIn
            }
        );

        // Return token to client
        return res.status(200).json({
            message: "Login successful",
            token
        });

    } catch (error) {
        next(error);
    }
};
