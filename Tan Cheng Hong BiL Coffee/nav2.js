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
            dropdown.src = "img/arrowdown_white.png"
        } else {
            // Change the src attribute of each dropdown back to the white version of the image
            dropdown.src = "img/arrowdown.png"
        }
    });

    // Check if the header is sticky
    if (header.classList.contains("sticky")) {
        // Change the src attribute of searchImage to the black version of the image
        searchImage.src = "img/searchbut_white.png";
    } else {
        // Change the src attribute of searchImage back to the white version of the image
        searchImage.src = "img/searchbut_black.png";
    }
});