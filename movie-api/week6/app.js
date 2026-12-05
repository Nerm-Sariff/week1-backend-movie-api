import "dotenv/config";
import express from "express";

import movieRouter from "./routes/movies.js";
import userRouter from "./routes/users.js";

import { notFoundHandler } from "./middleware/notFoundHandler.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

// Register valid routes
app.use("/movies", movieRouter);
app.use("/users", userRouter);

// Application-wide 404 handler
app.use(notFoundHandler);

// Application-wide error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log("JWT secret loaded:", Boolean(process.env.JWT_SECRET));
    console.log("JWT expiry:", process.env.JWT_EXPIRES_IN);
});
