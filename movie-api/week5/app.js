import "dotenv/config";
import express from "express";

import movieRouter from "./routes/movies.js";

import { notFoundHandler } from "./middleware/notFoundHandler.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

// Register valid routes
app.use("/movies", movieRouter);

// Application-wide 404 handler
app.use(notFoundHandler);

// Application-wide error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
