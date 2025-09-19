import * as React from 'react';
import axios from 'axios';
import { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import './newMovie.css';

function NewMovie() {
  // ✅ States
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [movies, setMovies] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [newMovie, setNewMovie] = useState({
    name: '',
    director: '',
    hero: '',
    rating: 0,
    img: ''
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });

  // ✅ Fetch movies from DB on mount
  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:5000/api/newmovie");
        setMovies(res.data);
      } catch (e) {
        console.error("Failed to fetch movies:", e);
        setSnackbar({ open: true, message: 'Failed to fetch movies!', severity: 'error' });
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  // ✅ Filtered + displayed movies
  const filteredMovies = movies.filter(movie =>
    movie.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const displayedMovies = showAll ? filteredMovies : filteredMovies.slice(0, 10);

  // ✅ Add new movie to DB + update UI
  const addNewMovie = async () => {
    if (!newMovie.name || !newMovie.img) {
      setSnackbar({ open: true, message: 'Please fill required fields!', severity: 'error' });
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/newmovie", newMovie);

      // Update local state with the new movie
      setMovies([...movies, res.data]);
      setNewMovie({ name: '', director: '', hero: '', rating: 0, img: '' });
      setOpenDialog(false);

      setSnackbar({ open: true, message: 'Movie added successfully!', severity: 'success' });
    } catch (e) {
      console.error("Failed to post in DB:", e);
      setSnackbar({ open: true, message: 'Failed to add movie!', severity: 'error' });
    }
  };

  return (
    <Box className="app-container">
      {/* 🔍 Search & Add button */}
      <div className='search-container'>
        <div>
          <h1 className='heading'>Movie Hub</h1>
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
                backgroundColor: '#ffffff',
                color: '#333333',
                '& fieldset': {
                  borderColor: '#e0e0e0',
                },
                '&:hover fieldset': {
                  borderColor: '#009688',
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
              backgroundColor: '#009688',
              '&:hover': { backgroundColor: '#00796b' }
            }}
          >
            Search
          </Button>
        </form>

        <IconButton
          aria-label="add movie"
          onClick={() => setOpenDialog(true)}
          sx={{
            mt: 2,
            backgroundColor: '#009688',
            color: 'white',
            '&:hover': {
              backgroundColor: '#00796b',
              transform: 'scale(1.1)',
              transition: 'transform 0.2s'
            }
          }}
        >
          <AddIcon />
        </IconButton>
      </div>

      {/* 🔄 Loader */}
      {loading ? (
        <Box display="flex" justifyContent="center" alignItems="center" height="50vh">
          <CircularProgress sx={{ color: '#009688' }} />
        </Box>
      ) : (
        <>
          {/* 🎬 Movies list */}
          <div className="movies-container">
            {displayedMovies.map(movie => (
              <Card key={movie._id} className="movie-card">
                <CardMedia component="img" height="250" image={movie.img} alt={movie.name} />
                <CardContent>
                  <Typography variant="h6" sx={{ color: '#333333' }}>{movie.name}</Typography>
                  <Typography variant="body2" sx={{ color: '#666666' }}>Director: {movie.director}</Typography>
                  <Typography variant="body2" sx={{ color: '#666666' }}>Hero: {movie.hero}</Typography>
                  <Typography variant="body2" sx={{ color: '#ff9800' }}>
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
                  color: '#009688',
                  borderColor: '#009688',
                  '&:hover': {
                    backgroundColor: 'rgba(0, 150, 136, 0.05)',
                    borderColor: '#00796b'
                  }
                }}
              >
                {showAll ? 'Show Less' : 'Show All'}
              </Button>
            </div>
          )}
        </>
      )}

      {/* ➕ Add Movie Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ backgroundColor: '#f5f5f5', color: '#333333' }}>Add New Movie</DialogTitle>
        <DialogContent sx={{ backgroundColor: '#fafafa', padding: '20px' }}>
          <TextField
            autoFocus
            margin="dense"
            label="Movie Name"
            fullWidth
            value={newMovie.name}
            onChange={(e) => setNewMovie({ ...newMovie, name: e.target.value })}
            InputLabelProps={{ sx: { color: '#666666' } }}
            sx={{ input: { color: '#333333' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#e0e0e0' }, '&:hover fieldset': { borderColor: '#009688' } } }}
          />
          <TextField
            margin="dense"
            label="Director"
            fullWidth
            value={newMovie.director}
            onChange={(e) => setNewMovie({ ...newMovie, director: e.target.value })}
            InputLabelProps={{ sx: { color: '#666666' } }}
            sx={{ input: { color: '#333333' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#e0e0e0' }, '&:hover fieldset': { borderColor: '#009688' } } }}
          />
          <TextField
            margin="dense"
            label="Hero"
            fullWidth
            value={newMovie.hero}
            onChange={(e) => setNewMovie({ ...newMovie, hero: e.target.value })}
            InputLabelProps={{ sx: { color: '#666666' } }}
            sx={{ input: { color: '#333333' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#e0e0e0' }, '&:hover fieldset': { borderColor: '#009688' } } }}
          />
          <TextField
            margin="dense"
            label="Rating (1-5)"
            type="number"
            fullWidth
            value={newMovie.rating}
            onChange={(e) => setNewMovie({ ...newMovie, rating: parseInt(e.target.value) })}
            inputProps={{ min: 1, max: 5 }}
            InputLabelProps={{ sx: { color: '#666666' } }}
            sx={{ input: { color: '#333333' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#e0e0e0' }, '&:hover fieldset': { borderColor: '#009688' } } }}
          />
          <TextField
            margin="dense"
            label="Image URL"
            fullWidth
            value={newMovie.img}
            onChange={(e) => setNewMovie({ ...newMovie, img: e.target.value })}
            InputLabelProps={{ sx: { color: '#666666' } }}
            sx={{ input: { color: '#333333' }, '& .MuiOutlinedInput-root': { '& fieldset': { borderColor: '#e0e0e0' }, '&:hover fieldset': { borderColor: '#009688' } } }}
          />
        </DialogContent>
        <DialogActions sx={{ backgroundColor: '#f5f5f5' }}>
          <Button onClick={() => setOpenDialog(false)} sx={{ color: '#009688' }}>Cancel</Button>
          <Button onClick={addNewMovie} variant="contained" sx={{ backgroundColor: '#009688', '&:hover': { backgroundColor: '#00796b' } }}>Add Movie</Button>
        </DialogActions>
      </Dialog>

      {/* ✅ Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={(event, reason) => {
          if (reason === 'clickaway') return;
          setSnackbar({ ...snackbar, open: false });
        }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default NewMovie;