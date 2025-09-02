// Combine Everything into One
//It reduces an array to a single value (like a sum, object, or string), using a function that accumulates results.

const numbers = [1, 2, 3, 4];

const total = numbers.reduce((acc, cv) => {
    console.log(acc, cv, index, arr)
    return acc + cv}, 0);

console.log(total); // 10
