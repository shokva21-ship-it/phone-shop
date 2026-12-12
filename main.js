
const buttons = document.querySelectorAll(".buy");
const count = document.getElementById("count");

let cart = 0;

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        cart++;
        count.textContent = cart;
    });
});
