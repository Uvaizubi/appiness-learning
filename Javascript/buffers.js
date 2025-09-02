const buf = Buffer.from("Hello")
console.log(buf)

let buf1 = Buffer.alloc(5);  // 5 bytes of zero-filled memory is allocated
buf1.write("Hello");
console.log(buf1.toString()); // Hello


//code 

function encodeFun(data, n ){
    let result = ''
    for (let i = 0; i<data.length; i++){
        let charData = data.charCodeAt(i);
        result += String.fromCharCode(charData + n)
    }
    return result;
}

// using charCodeAt(to ascii) and fromCharCode(to string form ascii)
function encodeFun(data, n ){
    let result = ''
    for (let i = 0; i<data.length; i++){
        let charData = data.charCodeAt(i);
        result += String.fromCharCode(charData + n)
    }
    return result;
}

function encodeWithBuffer(data, n) {
    // Create a buffer from the input string
    let buf = Buffer.from(data, 'utf8');

    // Modify each byte directly
    for (let i = 0; i < buf.length; i++) {
        buf[i] = buf[i] + n; // Increment ASCII value by n
    }

    // Convert buffer back to string
    return buf.toString('utf8');
}

let data = "abcd"
let n= 2;
console.log(encodeFun(data, n)); // Hello
console.log(encodeWithBuffer(data, n)); // Hello
