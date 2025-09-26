# 🎬 Movie Rack: A Personalized Movie Wardrobe App

## Project Description

**Movie Rack** (originally CineWardrobe) is a full-stack web application that re-imagines movie organization as styling outfits in a wardrobe. Users can search for movies, add them to a personal "closet" (watchlist), manage their "watched" status, and sort them like themed playlists.

The core goal is to make movie discovery simple, fun, and highly personalized by treating a movie collection as an organized, digital wardrobe.

***

## Key Features

* **OMDb-Only API:** Uses a single, reliable API (OMDb) for all movie search and detailed data retrieval (Title, Director, Genre, IMDb Rating).
* **Personalized Watchlist:** Users can add and permanently store movies in a MySQL database.
* **Watched Status Toggle:** Users can mark movies as "Watched" or "Unwatched" without removing them from the rack.
* **Themed Sorting:** Watchlist can be sorted by **IMDb Rating** (descending) and **Release Year** (newest first).
* **RESTful API:** Clean, well-defined backend endpoints for all CRUD (Create, Read, Update, Delete) operations.

***

## Tech Stack & Setup

This project uses a modern, two-part architecture for maximum performance and separation of concerns.

### 1. Backend (API & Database)

| Component | Technology | Details |
| :--- | :--- | :--- |
| **Language/Framework** | **Java** (JDK 21+) / **Spring Boot 3** | Handles all business logic, data persistence, and API calls. |
| **Database** | **MySQL** | Used for persistence of the user's movie collection ("The Closet"). |
| **API Integration** | **OMDb API** | Primary source for movie data and IMDb ratings. |
| **Build Tool** | **Maven** (`pom.xml`) | Manages dependencies and project builds. |
| **Libraries** | **`org.json`** | Used for parsing JSON responses from the OMDb API. |

### 2. Frontend (UI/UX)

| Component | Technology | Details |
| :--- | :--- | :--- |
| **Framework** | **React.js** (Vite) | Modern, fast library for building the user interface. |
| **Styling** | **React-Bootstrap** | Provides fast, responsive, mobile-first styling and UI components. |
| **State/Data Fetching** | **Axios / Fetch API** | Used for communicating with the local Spring Boot backend. |

***

## Getting Started (Local Setup)

To run this project on your machine, you need to set up the database and configure the API key.

### Prerequisites

* Java Development Kit (JDK 21 or later)
* Apache Maven
* MySQL Server (must be running on `localhost:3306`)
* Node.js and npm (or Yarn)

### 1. Backend Configuration

1.  **Database:** Create a database named **`movierack`** in your MySQL server.
2.  **API Key:** Obtain a free API key from the **OMDb API** website.
3.  **Update `application.properties`:** Navigate to `src/main/resources/application.properties` and update the following lines with your credentials:

    ```properties
    # Your local MySQL credentials
    spring.datasource.username=root
    spring.datasource.password=Your-MySQL-Password 
    
    # Your OMDb API Key
    omdb.api.key=YOUR-OMDB-API-KEY
    ```
4.  **Run Backend:** Start the Spring Boot application from your IDE or terminal:
    ```bash
    mvn spring-boot:run
    ```

### 2. Frontend Execution

1.  **Install Dependencies:** Navigate to the `movie-rack-frontend` directory and install packages:
    ```bash
    npm install
    ```
2.  **Run Frontend:** Start the React development server:
    ```bash
    npm run dev
    ```

The application will be accessible via your browser, usually at `http://localhost:5173`.
