const API_KEY = "7a187ba9";

const movieDetails = document.getElementById("movieDetails");
const backButton = document.getElementById("backButton");


// Get IMDb ID from the URL

const urlParams = new URLSearchParams(window.location.search);

const imdbID = urlParams.get("id");

console.log("IMDb ID:", imdbID);


// Load movie details

async function getMovieDetails() {

    if (!imdbID) {

        movieDetails.innerHTML = `
            <p>Movie ID is missing.</p>
        `;

        return;
    }


    const url =
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`;


    console.log("Requesting movie details...");


    try {

        const response = await fetch(url);

        const movie = await response.json();

        console.log("API response:", movie);


        if (movie.Response === "False") {

            movieDetails.innerHTML = `
                <p>${movie.Error}</p>
            `;

            return;
        }


        displayMovie(movie);

    } catch (error) {

        console.log("ERROR:", error);

        movieDetails.innerHTML = `
            <p>Something went wrong.</p>
        `;

    }

}


function displayMovie(movie) {

    const poster =
        movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Poster";


    movieDetails.innerHTML = `

        <div class="details-card">

            <img
                src="${poster}"
                alt="${movie.Title}"
            >

            <div class="details-info">

                <h2>${movie.Title}</h2>

                <p>
                    <strong>Year:</strong>
                    ${movie.Year}
                </p>

                <p>
                    <strong>Genre:</strong>
                    ${movie.Genre}
                </p>

                <p>
                    <strong>Director:</strong>
                    ${movie.Director}
                </p>

                <p>
                    <strong>Actors:</strong>
                    ${movie.Actors}
                </p>

                <p>
                    <strong>Rating:</strong>
                    ${movie.imdbRating}
                </p>

                <p>
                    <strong>Runtime:</strong>
                    ${movie.Runtime}
                </p>

                <p>
                    <strong>Plot:</strong>
                    ${movie.Plot}
                </p>

            </div>

        </div>

    `;

}


backButton.addEventListener("click", function() {

    window.location.href = "index.html";

});


getMovieDetails();