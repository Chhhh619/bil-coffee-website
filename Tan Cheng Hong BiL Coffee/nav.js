let menu = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

let isOpen = false;

menu.onclick = () => {
    isOpen = !isOpen;

    if (isOpen) {
        menu.innerHTML = "&#10005"; // Display the multiplication sign when the menu is open
    } else {
        menu.innerHTML = "&#9776"; // Display the hamburger icon when the menu is closed
    }

    navbar.classList.toggle('open');
}

window.addEventListener("scroll", function () {
    var header = document.querySelector("header");
    header.classList.toggle("sticky", window.scrollY > 0);

    // Get the image element by its id
    var searchImage = document.getElementById("searchImage");
    var dropdowns = document.querySelectorAll(".dropdown");

    // Apply the transition style to searchImage
    searchImage.style.transition = "all 0.3s ease 0s";

    dropdowns.forEach(function (dropdown) {
        // Apply the transition style to each dropdown
        dropdown.style.transition = "all 0.3s ease 0s";

        // Check if the header is sticky
        if (header.classList.contains("sticky")) {
            // Change the src attribute of each dropdown to the black version of the image
            dropdown.src = "img/arrowdown.png";
        } else {
            // Change the src attribute of each dropdown back to the white version of the image
            dropdown.src = "img/arrowdown_white.png";
        }
    });

    // Check if the header is sticky
    if (header.classList.contains("sticky")) {
        // Change the src attribute of searchImage to the black version of the image
        searchImage.src = "img/searchbut_black.png";
    } else {
        // Change the src attribute of searchImage back to the white version of the image
        searchImage.src = "img/searchbut_white.png";
    }
});
