import express from "express"
import movie from "../model/movie.js";

const router=express.Router()

// post
// Route → GET /newMovie
router.get("/", async (req, res) => {
  try {
    const movies = await movie.find(); // fetch all movies
    res.status(200).json(movies);
  } catch (err) {
    res.status(500).json({ error: "Error fetching movies", details: err.message });
  }
});

// POST new movie
router.post("/", async (req, res) => {
  try {
    const newMovie = new movie(req.body);
    await newMovie.save();
    res.status(201).json(newMovie);
  } catch (err) {
    res.status(400).json({ error: "Error adding movie", details: err.message });
  }
});



export default router