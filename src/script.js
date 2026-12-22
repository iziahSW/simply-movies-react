const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
let moviesDefaultSort;
let query;




function renderMovies(movies, title) {
  let moviesHTML;
  if (movies) {
    moviesHTML = movies.map((movie) => movieHTML(movie)).join("");
  } else {
    moviesHTML = "<p>No movies found</p>";
  }
  moviesGrid.innerHTML = moviesHTML;
  resultsInfo.innerHTML = `<span>Showing: </span>${title}`;
}

