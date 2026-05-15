let cartCount = 0;

const cartDisplay = document.getElementById("cart-count");

const addButtons = document.querySelectorAll(".add-cart");

const notification = document.getElementById("notification");

addButtons.forEach(button => {

    button.addEventListener("click", () => {

        cartCount++;

        cartDisplay.textContent = cartCount;

        notification.classList.add("show");

        setTimeout(() => {
            notification.classList.remove("show");
        }, 2000);

    });

});
/* Loader */

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    loader.style.display = "none";

});
/* Theme Toggle */

const toggle = document.querySelector(".theme-toggle");

toggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

});