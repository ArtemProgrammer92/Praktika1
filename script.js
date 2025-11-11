let numbersOfFilms = prompt("Скільки фільмів ви уже переглянули?");

console.log(numbersOfFilms);

let personalMovieDB = {
  count: numbersOfFilms,
  movies: {},
  actors: {},
  genres: [],
  privat: false,
};

let question1 = prompt("Один із останніх переглянутих фільмів?");
let question2 = prompt("На скільки ви оцінете його?");
let question3 = prompt("Один із останніх переглянутих фільмів?");
let question4 = prompt("На скільки ви оцінете його?");

personalMovieDB.movies[question1] = question2;
personalMovieDB.movies[question3] = question4;

console.log(personalMovieDB);
