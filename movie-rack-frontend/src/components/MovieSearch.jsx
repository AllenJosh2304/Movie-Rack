// src/components/MovieSearch.jsx
import React, { useState } from 'react';
import { searchOmdb } from '../api/movieRackApi';
import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';

const MovieSearch = ({ onAddToWatchlist }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const results = await searchOmdb(searchTerm);
      setMovies(results);
      if (results.length === 0) {
        setError('No movies found for your search term.');
      }
    } catch (err) {
      console.error("Search failed:", err);
      setError('Failed to fetch search results.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-4">
      <h2 className="text-center mb-4">Movie Search</h2>
      <Form onSubmit={handleSearch} className="mb-4">
        <Form.Group as={Row} controlId="formSearch">
          <Col sm={10}>
            <Form.Control
              type="text"
              placeholder="Search for movies by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              disabled={loading}
            />
          </Col>
          <Col sm={2}>
            <Button variant="primary" type="submit" disabled={loading} className="w-100">
              {loading ? 'Searching...' : 'Search'}
            </Button>
          </Col>
        </Form.Group>
      </Form>

      {error && <p className="text-danger text-center">{error}</p>}

      <Row xs={1} md={3} lg={4} className="g-4">
        {movies.map(movie => (
          <Col key={movie.imdbID}>
            <Card className="h-100 shadow-sm">
              <Card.Img variant="top" 
                        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450.png?text=No+Poster'} 
                        style={{ height: '350px', objectFit: 'cover' }} 
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fs-6">{movie.Title}</Card.Title>
                <Card.Text className="text-muted small">({movie.Year})</Card.Text>
                <Button 
                  variant="success" 
                  className="mt-auto" 
                  onClick={() => onAddToWatchlist(movie.imdbID)} 
                >
                  Add to Watchlist
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default MovieSearch;