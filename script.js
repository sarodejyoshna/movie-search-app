
const API_KEY = "7a187ba9";


const searchInput =
    document.getElementById("searchInput");

const searchButton =
    document.getElementById("searchButton");

const moviesContainer =
    document.getElementById("moviesContainer");

const message =
    document.getElementById("message");


// Search button

searchButton.addEventListener("click", searchMovies);


// Enter key

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        searchMovies();

    }

});


// Search movies

async function searchMovies() {

    const movieName =
        searchInput.value.trim();


    if (movieName === "") {

        message.textContent =
            "Please enter a movie name.";

        moviesContainer.innerHTML = "";

        return;
    }


    message.textContent = "Loading...";

    moviesContainer.innerHTML = "";


    const url =
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}`;


    try {

        const response =
            await fetch(url);

        const data =
            await response.json();


        console.log(data);


        if (data.Response === "False") {

            message.textContent =
                "No movies found.";

            return;
        }


        message.textContent = "";


        displayMovies(data.Search);


    } catch (error) {

        console.log(error);

        message.textContent =
            "Something went wrong.";

    }

}


// Display movies

function displayMovies(movies) {

    moviesContainer.innerHTML = "";


    movies.forEach(function(movie) {

        const movieCard =
            document.createElement("div");


        movieCard.classList.add("movie-card");


        const poster =
            movie.Poster !== "N/A"
                ? movie.Poster
                : "https://via.placeholder.com/300x450?text=No+Poster";


        movieCard.innerHTML = `

    <img
        src="${poster}"
        alt="${movie.Title}"
    >

    <h2>
        ${movie.Title}
    </h2>

    <p>
        Year: ${movie.Year}
    </p>

    <p>
        Type: ${movie.Type}
    </p>

    <button class="favorite-button">
        ❤️ Favorite
    </button>


`;
const favoriteButton =
    movieCard.querySelector(".favorite-button");

    favoriteButton.addEventListener("click", function(event) {

    event.stopPropagation();

    addFavorite(movie);

});

        // Open details page

        movieCard.addEventListener("click", function() {

            window.location.href =
                `details.html?id=${movie.imdbID}`;

        });


        moviesContainer.appendChild(movieCard);

    });

}
function addFavorite(movie) {

    let favorites =
        JSON.parse(localStorage.getItem("favorites")) || [];


    const alreadyFavorite =
        favorites.some(function(favorite) {

            return favorite.imdbID === movie.imdbID;

        });


    if (alreadyFavorite) {

        alert("Movie is already in favorites!");

        return;
    }


    favorites.push(movie);


    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );


    alert("Movie added to favorites ❤️");

}