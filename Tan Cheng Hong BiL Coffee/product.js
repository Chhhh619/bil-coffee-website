document.getElementById("orderButton").addEventListener("click", function () {
    // Use window.location.href to navigate to the target page
    window.location.href = "shipping.html";
});

// JavaScript code to handle form submission
document.getElementById("orderButton").addEventListener("click", function () {
    // Get selected size and grind type
    var sizeInputs = document.getElementsByName("size");
    var grindInputs = document.getElementsByName("grind");

    var selectedSize = "";
    var selectedGrind = "";

    // Loop through size inputs to find the selected one
    for (var i = 0; i < sizeInputs.length; i++) {
        if (sizeInputs[i].checked) {
            selectedSize = sizeInputs[i].value;
            break;
        }
    }

    // Loop through grind inputs to find the selected one
    for (var i = 0; i < grindInputs.length; i++) {
        if (grindInputs[i].checked) {
            selectedGrind = grindInputs[i].value;
            break;
        }
    }

    var priceElement = document.querySelector(".desc2 h3");
    var pricePerUnit;

    if (selectedSize === "1kg") {
        pricePerUnit = 253.00;
    } else {
        pricePerUnit = 67.00;
    }

    // Calculate the total price
    var totalPrice = pricePerUnit * quantity;

    // Perform any additional processing here (e.g., calculating total cost)

    // You can also submit the form data to a server using AJAX here

    // Display a confirmation message with size, grind type, quantity, and total price
    alert("Your Order Summary!\nSize: " + selectedSize + "\nGrind Type: " + selectedGrind + "\nQuantity: " + quantity + "\nTotal Price: MYR " + totalPrice.toFixed(2));
});

// Define a global variable to store the quantity
var quantity = 1;

const plus = document.querySelector(".plus"),
    minus = document.querySelector(".minus"),
    num = document.querySelector(".num");

plus.addEventListener("click", () => {
    quantity++;
    quantity = (quantity < 10) ? quantity : quantity;
    num.innerText = quantity;
});

minus.addEventListener("click", () => {
    if (quantity > 1) {
        quantity--;
        quantity = (quantity < 10) ? quantity : quantity;
        num.innerText = quantity;
    }
});

var sizeInputs = document.getElementsByName("size");
for (var i = 0; i < sizeInputs.length; i++) {
    sizeInputs[i].addEventListener("change", function () {
        var selectedSize = this.value;
        var priceElement = document.getElementById("productPrice");
        if (selectedSize === "1kg") {
            priceElement.textContent = "MYR 253.00";
        } else {
            priceElement.textContent = "MYR 67.00";
        }
    });
}
