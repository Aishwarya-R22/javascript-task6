let movies = [
  {name:"A", age:13},
  {name:"B", age:18},
  {name:"C", age:10}
];

let kidsMovies = movies.filter(movie => movie.age < 18);

kidsMovies.forEach(movie => console.log(movie.name));