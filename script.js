// Shopping cart counter
let cartCount = 0;

// Shop Now button
function showMessage() {
    alert("Welcome to FreshMart Supermarket! Start shopping today.");
}

// Add to Cart function
function addToCart() {
    cartCount++;

    // Update cart display
    document.getElementById("cart-status").textContent =
        "Items in cart: " + cartCount;

    alert("Product added to cart successfully!");

    console.log("Items in cart: " + cartCount);
}