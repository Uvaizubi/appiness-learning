//Transform each item
//It creates a new array by applying a function to every element in the original array.

const numbers = [1, 2, 3, 4];

const doubled = numbers.map(num => num * 2);
const doubled1 = numbers.map((cv, index, arr) => {
console.log(cv, index, arr);
return cv *2;
})
console.log(doubled); // [2, 4, 6, 8]
console.log(doubled1); // [2, 4, 6, 8]
