import express from "express";
import { authenticate } from "../middleware/authenticate.js";

import {
    registerUser,
    loginUser
} from "../controllers/userController.js";

const router = express.Router();

// Register a new user
router.post("/register", registerUser);

// Login an existing user
router.post("/login", loginUser);

//temporary protected route to test authentication middleware
router.get("/profile", authenticate, (req, res) => {
    res.status(200).json({
        message: "You are authenticated",
        user: req.user
    });
});

export default router;