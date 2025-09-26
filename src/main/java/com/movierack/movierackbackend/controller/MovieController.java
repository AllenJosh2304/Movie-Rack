package com.movierack.movierackbackend.controller;

import com.movierack.movierackbackend.model.Movie;
import com.movierack.movierackbackend.service.MovieService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movies")
@CrossOrigin(origins = "http://localhost:5173")
public class MovieController {

    @Autowired
    private MovieService movieService;

    // FIX: Changed PathVariable from movieTitle to imdbId
    @PostMapping("/add/{imdbId}")
    public ResponseEntity<?> addMovie(@PathVariable String imdbId) {
        try {
            Movie movie = movieService.addMovieToList(imdbId);
            return new ResponseEntity<>(movie, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            return new ResponseEntity<>(e.getMessage(), HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/all")
    public List<Movie> getAllMovies() {
        return movieService.getAllMovies();
    }

    @GetMapping("/sorted-by-rating")
    public List<Movie> getMoviesSortedByRating() {
        return movieService.getAllMoviesByRating();
    }

    @GetMapping("/sorted-by-year")
    public List<Movie> getMoviesSortedByYear() {
        return movieService.getAllMoviesByReleaseYear();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMovie(@PathVariable Long id) {
        movieService.deleteMovie(id);
        return new ResponseEntity<>(HttpStatus.NO_CONTENT);
    }

    @PutMapping("/watched/{id}")
    public Movie toggleWatchedStatus(@PathVariable Long id) {
        return movieService.toggleWatchedStatus(id);
    }
}