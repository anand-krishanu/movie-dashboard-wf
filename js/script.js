// --- Sample Movie Data ---
const movies = [
  { title: "Inception", genre: "Action", poster: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg" },
  { title: "The Dark Knight", genre: "Action", poster: "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg" },
  { title: "Interstellar", genre: "Drama", poster: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg" },
  { title: "Joker", genre: "Drama", poster: "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg" },
  { title: "The Hangover", genre: "Comedy", poster: "https://upload.wikimedia.org/wikipedia/en/9/9f/The_Hangover_Trilogy_DVD_cover.jpg" },
  { title: "Deadpool", genre: "Comedy", poster: "https://upload.wikimedia.org/wikipedia/en/2/23/Deadpool_%282016_poster%29.png" },
];

// DOM elements
const movieGrid = document.getElementById("movieGrid");
const watchLaterList = document.getElementById("watchLaterList");
const searchInput = document.getElementById("searchInput");

// Load watch later list from local storage
let watchLater = JSON.parse(localStorage.getItem("watchLater")) || [];

// --- Render Movie Cards ---
function renderMovies(movieArray) {
  movieGrid.innerHTML = "";
  movieArray.forEach((movie) => {
    const card = document.createElement("div");
    card.classList.add("col-md-3");
    card.innerHTML = `
      <div class="card h-100">
        <img src="${movie.poster}" class="card-img-top" alt="${movie.title}">
        <div class="card-body text-center">
          <h5 class="card-title">${movie.title}</h5>
          <p class="card-text">${movie.genre}</p>
          <button class="btn btn-sm btn-outline-success" onclick="addToWatchLater('${movie.title}')">
            ➕ Watch Later
          </button>
        </div>
      </div>
    `;
    movieGrid.appendChild(card);
  });
}

// --- Filter by Genre ---
document.querySelectorAll(".genre-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const genre = btn.dataset.genre;
    if (genre === "All") {
      renderMovies(movies);
    } else {
      const filtered = movies.filter((m) => m.genre === genre);
      renderMovies(filtered);
    }
  });
});

// --- Add to Watch Later ---
function addToWatchLater(title) {
  const movie = movies.find((m) => m.title === title);
  if (!watchLater.some((m) => m.title === title)) {
    watchLater.push(movie);
    localStorage.setItem("watchLater", JSON.stringify(watchLater));
    renderWatchLater();
  } else {
    alert(`${title} is already in your watch later list!`);
  }
}

// --- Remove from Watch Later ---
function removeFromWatchLater(title) {
  // Filter out the movie to remove
  watchLater = watchLater.filter((movie) => movie.title !== title);

  // Update local storage and re-render
  localStorage.setItem("watchLater", JSON.stringify(watchLater));
  renderWatchLater();
}

// --- Render Watch Later ---
function renderWatchLater() {
  watchLaterList.innerHTML = "";

  if (watchLater.length === 0) {
    watchLaterList.innerHTML =
      "<p class='text-muted text-center'>No movies added yet.</p>";
    return;
  }

  watchLater.forEach((movie) => {
    const card = document.createElement("div");
    card.classList.add("col-md-2");

    card.innerHTML = `
      <div class="card h-100">
        <img src="${movie.poster}" class="card-img-top" alt="${movie.title}">
        <div class="card-body text-center">
          <p class="small mb-1">${movie.title}</p>
          <button class="btn btn-sm btn-outline-danger" onclick="removeFromWatchLater('${movie.title}')">
            ❌ Remove
          </button>
        </div>
      </div>
    `;
    watchLaterList.appendChild(card);
  });
}


// --- Simulated Delayed Search (using Promise + setTimeout) ---
function searchMovies(query) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const results = movies.filter((movie) =>
        movie.title.toLowerCase().includes(query.toLowerCase())
      );
      resolve(results);
    }, 1000); // delay 1s to simulate API
  });
}

// --- Handle Search ---
document.getElementById("searchBtn").addEventListener("click", async () => {
  const query = searchInput.value.trim();
  if (query === "") {
    renderMovies(movies);
    return;
  }
  movieGrid.innerHTML = "<h5 class='text-center text-muted'>Searching...</h5>";
  const results = await searchMovies(query);
  if (results.length === 0) {
    movieGrid.innerHTML = "<h5 class='text-center text-danger'>No movies found!</h5>";
  } else {
    renderMovies(results);
  }
});

// --- Dark/Light Mode Toggle ---
const themeToggle = document.getElementById("themeToggle");

// Load saved theme from localStorage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.checked = true;
}

// Toggle theme on switch change
themeToggle.addEventListener("change", () => {
  if (themeToggle.checked) {
    document.body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark-mode");
    localStorage.setItem("theme", "light");
  }
});

// --- Initial Load ---
renderMovies(movies);
renderWatchLater();