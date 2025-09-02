function squareOfUnsortedArray (){
let arr = [-4,-1,0,6,3]
for(let i=0; i<arr.length; i++){
    arr[i] = arr[i]**2;
}
console.log(arr)

    for(let i=0; i<arr.length; i++){
        arr
        for(let j=i+1;j<arr.length; j++){
            if(arr[i]>arr[j]){
                let temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp
            }
        }
    }
console.log(arr)

}
const result = squareOfUnsortedArray()