package com.movierack.movierackbackend.repository;

import com.movierack.movierackbackend.model.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Long> {

    List<Movie> findAllByOrderByImdbRatingDesc();

    List<Movie> findAllByOrderByReleaseYearDesc();
}