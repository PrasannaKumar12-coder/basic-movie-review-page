import { useState, useEffect } from 'react';
import * as React from 'react';
import axios from "axios";
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import './movieList.css';

function MovieList() {
  const [showAll, setShowAll] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);

  // ✅ Fetch movies from backend
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/newmovie");
        setMovies(res.data);
      } catch (e) {
        console.error("Failed to fetch movies:", e);
      }
    };   
    fetchMovies();
  }, []);

  // ✅ Filter movies
  const filteredMovies = movies.filter(movie =>
    movie.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.director.toLowerCase().includes(searchTerm.toLowerCase()) ||
    movie.hero.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const displayedMovies = showAll ? filteredMovies : filteredMovies.slice(0, 10);

  return (
    <Box className="app-container">
      <div className='search-container'>
        <div>
          <h1 className='heading'>Cinematic Selections 🎬</h1>
        </div>
        <form className="search-form">
          <TextField
            type="search"
            placeholder='Search movies...'
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px 0 0 8px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: '#e0e0e0',
                '& fieldset': {
                  borderColor: '#5e35b1',
                },
                '&:hover fieldset': {
                  borderColor: '#673ab7',
                },
              },
            }}
          />
          <Button
            variant="contained"
            className="search-button"
            sx={{
              borderRadius: '0 8px 8px 0',
              padding: '14px 24px',
              backgroundColor: '#4a90e2',
              '&:hover': {
                backgroundColor: '#357abD',
              }
            }}
          >
            Search
          </Button>
        </form>
      </div>

      <div className="movies-container">
        {displayedMovies.map(movie => (
          <Card
            key={movie._id}
            className="movie-card"
            sx={{
              backgroundColor: '#333333',
              color: '#e0e0e0',
              transition: 'transform 0.3s, box-shadow 0.3s',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: '0 10px 20px rgba(0,0,0,0.5)',
              }
            }}
          >
            <CardMedia
              component="img"
              height="200"
              image={movie.img}
              alt={movie.name}
            />
            <CardContent>
              <Typography gutterBottom variant="h6" component="div" sx={{ color: '#e0e0e0' }}>
                {movie.name}
              </Typography>
              <Typography variant="body2" color="#b0bec5">
                Director: {movie.director}
              </Typography>
              <Typography variant="body2" color="#b0bec5">
                Hero: {movie.hero}
              </Typography>
              <Typography variant="body2" color="#b0bec5">
                Rating: {"⭐".repeat(movie.rating)}{"☆".repeat(5 - movie.rating)} ({movie.rating}/5)
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMovies.length > 10 && (
        <div className="show-more-container">
          <Button
            variant="outlined"
            onClick={() => setShowAll(!showAll)}
            sx={{
              margin: '20px 0',
              padding: '10px 30px',
              borderColor: '#80deea',
              color: '#80deea',
              '&:hover': {
                borderColor: '#4dd0e1',
                backgroundColor: 'rgba(128, 222, 234, 0.1)',
              }
            }}
          >
            {showAll ? 'Show Less' : 'Show All'}
          </Button>
        </div>
      )}
    </Box>
  );
}

export default MovieList;