const increment = document.querySelector("#increment");
const reset = document.querySelector("#reset");
const counter = document.querySelector("#counter")

let count = 0;

increment.addEventListener('click', () => {
    count++;
    counter.textContent = `${count}`;
})

reset.addEventListener('click', () => {
    count = 0;
    counter.textContent = `${count}`
})


