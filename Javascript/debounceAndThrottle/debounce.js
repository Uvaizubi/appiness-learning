let count = 0;
const getData = ( ) => {
console.log("count = ", count++)	
}

//debounce method
function doSomeMagic(fn ,d) {
let timer
return function() {
    // let context = this;
    // let args = arguments;
    console.log(timer)
    clearTimeout(timer)
    timer = setTimeout(() => {
        getData()
    }, d)
}
}

//modified debounce function which fires on each key press
const betterFunction = doSomeMagic(getData, 300)
betterFunction()
betterFunction()