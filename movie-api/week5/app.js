import express from "express";
import movieRouter from "./routes/movies.js";

const app = express();

app.use(express.json());

// Register movie routes
app.use("/movies", movieRouter);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
