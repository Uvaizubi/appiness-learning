/** We have 2 phases for javascript code execution - Initially A Global Execution Context is created
 * 1. MEMORY CREATION PHASE - Scans the code and allocates the memory for variables and functions
 *      In the case of variables it allocates memory and stores the value undefined. 
 *      In the case of functions it stores whole function body
 * So, Basically it allocates the memory for a, square, square2 and square4. 
 * 
 * 2. CODE EXECUTION PHASE - Javascript code executes line by line and assigns the associated value
 *      and stores in these memory
 *      > When it encounters the function call, it creates a new execution context all together
 *          basically it treats it as a new program
 * 
 * */

var a = 2
function square(num){
    var ans =  num*num;
    return ans;
}

var square2 = square(a);
var square4 = square(4);

console.log(square2, square4);