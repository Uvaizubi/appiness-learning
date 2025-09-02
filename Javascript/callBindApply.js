// // function greet(city, state) {
// //     console.log(this.name, city, state);
// //   }
  
// //   const person = { name: "Uvaiz",  };
  
// //   // greet.call(person, "bangalore", "kar"); // Uvaiz
// //   // greet.apply(person, ["1","2","3"]); // Uvaiz
// //   const bound = greet.bind(person);
// //   // console.log(JSON.stringify(bound))
// //   bound("1", "2"); // Uvaiz

// //   // greet()
  


//   const myPromise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Success!");
//       // reject("Error occurred");
//     }, 1000);
//   });
  
//   myPromise
//     .then(result => console.log(result))
// //     .catch(err => console.error(err));


// function isArmstrong(num) {
//   const digits = num.toString().split("");
//   const power = digits.length;

// let result = 0;
//   // const sum = digits.reduce((acc, d) => acc + Math.pow(+d, power), 0);
//   for(let i=0; i<power; i++){
// result = digits[i]**power + result
//   }

//   return result === num;
// }

// console.log(isArmstrong(153));  // true
// console.log(isArmstrong(9474)); // true
// console.log(isArmstrong(123));  // false


let str = "abcd efgh hijk"
"hijk efgh abcd"

for(let i=str.length-1; i>=0; i--){
  console.log(str[i])
}