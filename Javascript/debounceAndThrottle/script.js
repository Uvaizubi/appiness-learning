const input = document.querySelector("input");
const defaultText = document.getElementById("default");
const debounceText = document.getElementById("debounce");
const throttleText = document.getElementById("throttle");

input.addEventListener('input',e=> {
    console.log(e.target.value)
    defaultText.textContent = e.target.value;
    debounceText.textContent = e.target.value;
    throttleText.textContent = e.target.value;

})