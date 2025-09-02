//Pick Only What You Need
//It creates a new array that includes only the items that pass a test (return true) from your function.

const numbers = [1, 2, 3, 4, 5];

const evens = numbers.filter(num => num % 2 === 0);

console.log(evens); // [2, 4]
