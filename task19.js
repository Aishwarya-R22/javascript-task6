let salary = [20000,50000,70000,10000];

let highest = salary.reduce((max, num) => {
  return num > max ? num : max;
});

console.log(highest);