package com.movierack.movierackbackend.service;

import com.movierack.movierackbackend.model.Movie;
import com.movierack.movierackbackend.repository.MovieRepository;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.json.JSONObject;

import java.util.List;

@Service
public class MovieService {

    private final MovieRepository movieRepository;
    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${omdb.api.key}")
    private String omdbApiKey;

    @Autowired
    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
    }

    @PostConstruct
    public void init() {
        System.out.println("\n*** DEBUG: OMDb Key being used: [" + omdbApiKey + "] ***\n");
    }

    // FIX: The method now accepts the reliable IMDb ID instead of the movie title.
    public Movie addMovieToList(String imdbId) {
        // FIX: Using 'i=' for reliable lookup instead of 't='
        String omdbUrl = "http://www.omdbapi.com/?i=" + imdbId + "&apikey=" + omdbApiKey + "&plot=full";
        String omdbResponse = restTemplate.getForObject(omdbUrl, String.class);
        JSONObject omdbJson = new JSONObject(omdbResponse);

        if (omdbJson.getString("Response").equals("False")) {
            throw new RuntimeException("Movie not found in OMDb API with ID: " + imdbId);
        }

        Movie movie = new Movie();
        movie.setTitle(omdbJson.getString("Title"));
        movie.setDirector(omdbJson.getString("Director"));
        movie.setReleaseYear(Integer.parseInt(omdbJson.getString("Year")));
        movie.setGenre(omdbJson.getString("Genre"));
        movie.setImdbRating(omdbJson.getDouble("imdbRating"));

        return movieRepository.save(movie);
    }

    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    public List<Movie> getAllMoviesByRating() {
        return movieRepository.findAllByOrderByImdbRatingDesc();
    }

    public List<Movie> getAllMoviesByReleaseYear() {
        return movieRepository.findAllByOrderByReleaseYearDesc();
    }

    public void deleteMovie(Long id) {
        movieRepository.deleteById(id);
    }

    public Movie toggleWatchedStatus(Long movieId) {
        Movie movie = movieRepository.findById(movieId)
                .orElseThrow(() -> new RuntimeException("Movie not found with ID: " + movieId));

        movie.setWatched(!movie.getWatched());
        return movieRepository.save(movie);
    }
}