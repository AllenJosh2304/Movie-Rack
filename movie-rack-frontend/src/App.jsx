// src/App.jsx
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert, Form } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

import MovieSearch from './components/MovieSearch';
import { fetchMovies, addMovieToRack, removeMovieFromRack } from './api/movieRackApi';

// Function to handle toggling the Watched status (calls the backend PUT endpoint)
const toggleWatchedStatus = async (movieId) => { 
  await fetch(`http://localhost:8080/api/movies/watched/${movieId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
  });
};


function App() {
  const [moviesOnRack, setMoviesOnRack] = useState([]);
  const [sortOption, setSortOption] = useState('all');
  const [loading, setLoading] = useState(true);

  // --- Data Loading Logic (Runs when sort option changes) ---
  useEffect(() => {
    loadMovies();
  }, [sortOption]);

  const loadMovies = async () => {
    setLoading(true);
    try {
      const data = await fetchMovies(sortOption);
      setMoviesOnRack(data);
    } catch (error) {
      console.error('Failed to load movies from the rack:', error);
      // Fallback for failed backend call
      setMoviesOnRack([]);
    } finally {
      setLoading(false);
    }
  };

  // --- Action Handlers ---
  const handleAddToWatchlist = async (movieTitle) => {
    try {
      const newMovie = await addMovieToRack(movieTitle);
      // Update the local state with the new movie
      setMoviesOnRack(prevMovies => [...prevMovies, newMovie]);
    } catch (error) {
      alert(`Could not add movie: ${movieTitle}. Please ensure the title is exact and the backend is running.`);
      console.error('Error adding movie to backend:', error);
    }
  };

  const handleToggleWatched = async (movieId, currentStatus) => {
    try {
      // Calls the new PUT endpoint on the backend
      await toggleWatchedStatus(movieId);
      
      // Optimistically update the UI by mapping over the array
      setMoviesOnRack(prevMovies => 
        prevMovies.map(movie => 
          movie.id === movieId ? { ...movie, watched: !currentStatus } : movie
        )
      );
    } catch (error) {
      console.error('Error toggling watched status:', error);
    }
  };

  const handleRemoveFromRack = async (movieId) => {
    try {
      await removeMovieFromRack(movieId);
      // Filter out the deleted movie from the local state
      setMoviesOnRack(prevMovies => prevMovies.filter(movie => movie.id !== movieId));
    } catch (error) {
      console.error('Error removing movie from backend:', error);
    }
  };

  if (loading) {
      return <Container className="p-5 text-center"><p>Loading application...</p></Container>;
  }
  
  return (
    <div className="min-h-screen bg-light">
      <Container className="py-5">
        <h1 className="text-center mb-5 text-dark">🎬 Movie Rack: The Personalized Closet</h1>
        
        {/* Movie Search Section */}
        <MovieSearch onAddToWatchlist={handleAddToWatchlist} />

        <hr className="my-5" />

        {/* Watchlist Section */}
        <Row className="mb-3 align-items-center">
          <Col>
            <h2 className="text-xl font-weight-bold text-dark">Your Closet (Watchlist)</h2>
          </Col>
          <Col xs={12} md={4} className="d-flex justify-content-end">
            <Form.Select 
              value={sortOption} 
              onChange={(e) => setSortOption(e.target.value)}
              className="w-auto"
            >
              <option value="all">Sort By...</option>
              <option value="rating">IMDb Rating (Highest)</option>
              <option value="year">Release Year (Newest)</option>
            </Form.Select>
          </Col>
        </Row>
        
        {moviesOnRack.length === 0 && (
          <Alert variant="info" className="text-center">
            Your Movie Rack is empty. Use the search bar to find and add movies!
          </Alert>
        )}

        <Row xs={1} md={2} lg={3} className="g-4">
          {moviesOnRack.map(movie => (
            <Col key={movie.id}>
              <Card className={`h-100 shadow-sm border-2 ${movie.watched ? 'border-success' : 'border-secondary'}`}>
                <Card.Body className="d-flex flex-column justify-content-between">
                  <div>
                    <Card.Title className="text-truncate">{movie.title}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted small">
                      Dir: {movie.director} ({movie.releaseYear})
                    </Card.Subtitle>
                    <p className="text-warning h5 font-weight-bold">
                      IMDb: {movie.imdbRating}
                    </p>
                  </div>
                  
                  <div className="d-flex justify-content-between mt-3">
                    <Button 
                      variant={movie.watched ? "success" : "outline-success"} 
                      onClick={() => handleToggleWatched(movie.id, movie.watched)}
                      className="flex-grow-1 me-2"
                    >
                      {movie.watched ? 'Watched Already ✅' : 'Mark as Watched'}
                    </Button>
                    <Button 
                      variant="danger" 
                      onClick={() => handleRemoveFromRack(movie.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default App;