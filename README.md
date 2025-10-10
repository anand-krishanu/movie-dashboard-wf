# Movie Explorer Dashboard

## Project Overview

Movie Explorer Dashboard is a responsive web application that allows users to browse, search, and manage movies. Users can filter movies by genre, add movies to a "Watch Later" list, and switch between dark and light themes.

## Features

* Browse a list of movies with posters, title, and genre.
* Filter movies by genre.
* Search movies by title.
* Add movies to a "Watch Later" list stored in local storage.
* Remove movies from the "Watch Later" list.
* Dark/Light mode toggle for comfortable viewing.
* Responsive design using Bootstrap.

## Tech Stack

* HTML, CSS, JavaScript
* Bootstrap 5
* Local JSON data (`movies.json`) for movie details
* Local Storage API

## Project Structure

```
movie-explorer/
├─ index.html
├─ landing.html
├─ css/
│  └─ style.css
├─ js/
│  ├─ script.js
│  └─ movies.json
└─ README.md
```

## How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/anand-krishanu/movie-dashboard-wf.git
```

2. Open `index.html` in a browser.
3. Ensure `js/movies.json` is in place to load movies.

## Screenshots

*(Add screenshots of the carousel, movie grid, watch later section, and dark mode toggle)*

## Learning Outcomes

* DOM manipulation using JavaScript.
* Event handling (click events, search input, theme toggle).
* Fetching JSON data and rendering dynamically.
* Using local storage to persist user data.
* Responsive design with Bootstrap.
* Integrating a carousel and custom components.
* Implementing a dark/light theme toggle.

## Future Enhancements

* Integrate with an external movie API for dynamic data.
* Add user authentication for personalized watch lists.
* Pagination or infinite scroll for large movie datasets.
* Advanced search and filtering options.
