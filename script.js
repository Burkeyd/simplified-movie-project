// scripts.js  the code is entered here

const API_KEY = "f18f9a3d";

const movieListEl = document.getElementById("moviesGrid");
const searchInputEl = document.getElementById("searchInput"); // input from search bar
const sortSelectEl = document.getElementById("sortSelect"); // input from sort options
const searchFormEl = document.getElementById("searchForm");
const resultsInfoEl = document.getElementById("resultsInfo");

let currentMovies = [];

// Event Listener Search
searchFormEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const searchTerm = searchInputEl.value.trim();
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

// Event Listener Sort
sortSelectEl.addEventListener("change", (e) => {
  sortMovies(e.target.value);
});
function sortMovies(sortOption) {
  let sortedMovies = [...currentMovies];
  if (sortOption === "a-z") {
    sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
  } else if (sortOption === "z-a") {
    sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
  } else if (sortOption === "newest") {
    sortedMovies.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
  } else if (sortOption === "oldest") {
    sortedMovies.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
  }

  // Update the UI with the sorted movies
  // updateMovieList(sortedMovies);
  // movieHTML=(sortedMovies).join("");;
  movieListEl.innerHTML = sortedMovies
    .map((movie) => movieHTML(movie))
    .join("");
}

// Show skeleton loading cards
function showSkeletons() {
  const skeletons = Array(10)
    .fill(0)
    .map(
      () => `
    <div class="movie-card movie-card--skeleton">
      <div class="movie-card__img movie-card__img--skeleton"></div>
      <h2 class="movie-card__title movie-card__title--skeleton"></h2>
      <p class="movie-card__year movie-card__year--skeleton"></p>
    </div>
  `,
    )
    .join("");

  movieListEl.innerHTML = skeletons;
}

// Fetch movies from API
async function fetchMovies(searchTerm) {
  showSkeletons();

  try {
  
  const movies = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`,
  );
  const movieData = await movies.json();

  // resultsInfo.textContent = `Showing: ${searchTerm}`;
  resultsInfoEl.innerHTML = `<span>Showing: </span>${searchTerm}`;

  if (movieData.Response === "False") {
    currentMovies = [];
    movieListEl.innerHTML = `<p class="error-message">No movies found for "${searchTerm}". Please try a different search term.</p>`;
    return;
  }

  currentMovies = movieData.Search;
  sortMovies(sortSelectEl.value); // Sort the movies based on the selected option

} catch (error) {
  console.error(error);
  movieListEl.innerHTML = `<p class="error-message">An error occurred while fetching movies. Please try again later.</p>`;
}
  // movieListEl.innerHTML = movieData.Search.map((movie) =>
  //   movieHTML(movie),
  // ).join("");
}

// Display the movies
function movieHTML(movie) {
  let poster;
  const placeholder = `<div class="movie-card__poster-placeholder">Movie Poster<br />Not Available</div>`;

  if (movie.Poster && movie.Poster !== "N/A") {
    poster = `<img class="movie-card__img" src="${movie.Poster}" alt="${movie.Title}"
    onerror="posterFailed(this)"/>`;
  } else {
    // poster = `<div class="movie-card__poster-placeholder">Movie Poster<br />Not Available</div>`;
    poster = placeholder;
  }
  return `
    <div class="movie-card">
      ${poster}
      <h2 class="movie-card__title">${movie.Title}</h2>
      <p class="movie-card__year">${movie.Year}</p>
    </div>
  `;
}

// If movie lookup fails at time of display
function posterFailed(img) {
  img.outerHTML = `<div class="movie-card__poster-placeholder">Movie Poster<br />Not Available</div>`;
}

fetchMovies("Marvel");

