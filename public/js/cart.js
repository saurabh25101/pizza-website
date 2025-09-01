 // Function to add an item to the cart
function addToCart(item) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(cartItem => cartItem.name === item.name);

    if (existingItem) {
        // If item already exists, increase the quantity
        existingItem.quantity += item.quantity;
    } else {
        // If item doesn't exist, add new item to cart
        cart.push(item);
    }

    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay(); // Update the cart display after adding item
    updateCartCount();   // Update the cart item count after adding item
}

// Function to update the cart display
function updateCartDisplay() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsDiv = document.getElementById('cart-items');
    let total = 0;

    // Clear current cart items in the display
    cartItemsDiv.innerHTML = '';

    // Iterate over each item in the cart and display it
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        const itemTotal = (item.price * item.quantity).toFixed(2);

        itemDiv.innerHTML = `
            <div class="cart-item-image-container">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            </div>
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>Price: ₹${item.price.toFixed(2)}</p>
                <div class="quantity-controls">
                    <button onclick="changeQuantity('${item.name}', -1)">-</button>
                    <input type="text" value="${item.quantity}" readonly class="quantity-input">
                    <button onclick="changeQuantity('${item.name}', 1)">+</button>
                </div>
                <p>Item Total: ₹${itemTotal}</p>
                <button class="remove-item-button" onclick="removeItem('${item.name}')">Remove</button>
            </div>
        `;
        cartItemsDiv.appendChild(itemDiv);
        total += parseFloat(itemTotal);
    });

    // Display total amount
    document.querySelector('.cart-summary strong').innerText = `Total: ₹${total.toFixed(2)}`;
}

// Function to update cart count (total number of items)
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    document.querySelector('.cart-count').innerText = totalItems;
}

// Function to change quantity of an item
function changeQuantity(name, amount) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.map(item => {
        if (item.name === name) {
            // Ensure quantity doesn't go below 1
            item.quantity = Math.max(1, item.quantity + amount);
        }
        return item;
    });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay(); // Re-render cart items after changing quantity
    updateCartCount();   // Update cart item count
}

// Function to remove an item from the cart
function removeItem(name) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.name !== name); // Remove item with the given name
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay(); // Re-render cart items after removal
    updateCartCount();   // Update cart item count
}

// Function to clear the cart
function clearCart() {
    localStorage.removeItem('cart');
    updateCartDisplay(); // Re-render cart items after clearing
    updateCartCount();   // Update cart item count
}

// Ensure the cart is displayed when the page is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateCartDisplay();
    updateCartCount();
});
