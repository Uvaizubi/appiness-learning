let a = 0;
const obj = {
    name: "Uvaiz",
    arrow: () => {
      console.log(this); // Inherited from outer scope
    },
    regular() {
      console.log(obj.name); // Refers to obj
    }
  };
  

  obj.arrow()
  console.log(obj)

  console.log(this)


  //
  function Counter() {
    this.count = 0;
  
    this.increment = function () {
      this.count++;
      console.log(this.count);
    };
  }
  
  const c = new Counter();
  console.log(c)
  c.increment(); // 1
  