function removeConsecEle(str){
    console.log(str.length)
let stack = []
let top = 0
stack.push(str[0])
for(let i=1; i<str.length; i++){
    console.log(str[i])
if(stack[top] == str[i]){
stack.pop()
top--
}else{
    stack.push(str[i])
    top++
}
console.log(stack)
}
}

let str = "abbacd"
let res = removeConsecEle(str)