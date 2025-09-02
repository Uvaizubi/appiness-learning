class Counter{
constructor(){
    this.count = 0;
}
    increment (){
    this.count++;
    console.log(this.count);
}
decrement (){
    this.count--;
    console.log(this.count);
}
}

let counterInstance = new Counter();
counterInstance.increment()
counterInstance.increment()
counterInstance.increment()
counterInstance.increment()
counterInstance.increment()
counterInstance.increment()
counterInstance.decrement()

//same above class using contructor function
function counterNew(){
    let count = 0;
    increment =  function(){
        count++;
        console.log(count);
    }
    this.decrement = function(){
        count--;
        console.log(count);
    }
}

let newIncrement = new counterNew();
newIncrement.increment()