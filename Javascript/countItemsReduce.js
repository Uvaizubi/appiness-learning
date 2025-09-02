const fruits = ['apple', 'asas', 'apple', 'mango', 'ahasjhajshjsd'];

const count = fruits.reduce((acc, fruit) => {
acc[fruit] = (acc[fruit] || 0) + 1;
return acc
}, {})

console.log(count)

//longest word in array

const longest = fruits.reduce((longest, current) => {
    return current.length > longest.length ? current : longest
}, "")
console.log(longest)
