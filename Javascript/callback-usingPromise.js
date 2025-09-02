function delay(time, data){
    return new Promise(resolve => setTimeout(() => {
        console.log(data)
        resolve()
    }, time))
}

// delay(1000, "one").then(()=> {
//     return delay(1000, "two")
// }).then(()=> {
//     return "three";//delay(1000, "three")
// }).then((data)=> {
//     console.log(data)
// })


//chatgpt answer

// function delay(ms) {
//     return new Promise(resolve => setTimeout(resolve, ms));
//   }
  
//   delay(1000)
//     .then(() => {
//       console.log("two");
//       return delay(1000);
//     })
//     .then(() => {
//       console.log("one");
//       return delay(1000);
//     })
//     .then(() => {
//       console.log("Hello");
//     });
  

    //using async await

async function printValue(){

    await delay(1000,"One")
    console.log("Async / Await");

    await delay(1000,"two")
    await delay(1000,"three")
    console.log("Async / Await");

}
// printValue()

// let data = delay(1000, "one")
// // console.log("data =>", data)
// data.then(()=> {
// console.log("data =>", data)
// return delay(1000, "one");
// }).then(()=> {
// console.log("data =>", data)
    
// })