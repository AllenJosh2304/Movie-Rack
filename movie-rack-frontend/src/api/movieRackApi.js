// src/api/movieRackApi.js
import axios from 'axios';

// The URL for your running Spring Boot backend
const BACKEND_API_URL = 'http://localhost:8080/api/movies';
// The OMDb API Key is needed here for the search component
const OMDB_API_KEY = '7af4d06c'; // <-- USE YOUR ACTUAL KEY HERE

// --- Backend (Spring Boot) Communication ---

// Fetches all movies from your database (with sorting)
export const fetchMovies = async (sortOption = 'all') => {
  let endpoint = '';
  if (sortOption === 'rating') {
    endpoint = '/sorted-by-rating';
  } else if (sortOption === 'year') {
    endpoint = '/sorted-by-year';
  } else {
    endpoint = '/all';
  }
  const response = await axios.get(`${BACKEND_API_URL}${endpoint}`);
  return response.data;
};

// Adds a movie to your database (saves to the 'closet')
export const addMovieToRack = async (movieTitle) => {
  const encodedTitle = encodeURIComponent(movieTitle);
  // This calls your POST endpoint: /api/movies/add/{movieTitle}
  const response = await axios.post(`${BACKEND_API_URL}/add/${encodedTitle}`);
  return response.data;
};

// Removes a movie from your database
export const removeMovieFromRack = async (movieId) => {
  await axios.delete(`${BACKEND_API_URL}/${movieId}`);
};

// --- Frontend (OMDb) Search Logic ---

// Searches OMDb API for movies to display in results list
export const searchOmdb = async (searchTerm) => {
  const response = await axios.get(`http://www.omdbapi.com/`, {
    params: {
      apikey: OMDB_API_KEY,
      s: searchTerm, // 's' is OMDb's search parameter
    },
  });
  // Returns the Search results array, or an empty array if not found
  return response.data.Search || [];
};