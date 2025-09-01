const cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to display cart items and total price
function displayCartSummary() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        totalPriceElement.innerText = '0.00';
    } else {
        let totalPrice = 0;
        cartItemsContainer.innerHTML = ''; // Clear existing items
        cart.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.classList.add('cart-item');
            const itemTotal = item.price * item.quantity; // Correct total calculation
            itemElement.innerHTML = `
                <p><strong>${item.name}</strong> - ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Total: ₹${itemTotal.toFixed(2)}</p>
            `;
            cartItemsContainer.appendChild(itemElement);
            totalPrice += itemTotal; // Add to total price
        });
        totalPriceElement.innerText = totalPrice.toFixed(2); // Set total price
    }
}

// Event listener for form submission
document.getElementById('checkout-form').addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate form inputs
    const name = document.getElementById('name').value;
    const address = document.getElementById('address').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;

    if (!name || !address || !phone || !email) {
        alert('All fields are required.');
        return;
    }

    // Collect form data
    const orderDetails = {
        customerName: name, // Fix key name to match backend
        email: email,
        address: address,
        phone: phone,
        paymentMethod: document.getElementById('payment').value,
        items: cart, // Fix key name to match backend
        total: parseFloat(document.getElementById('total-price').innerText), // Fix key name to match backend
    };

    // Send order details to the backend (AJAX request)
    fetch('http://localhost:3003/checkout', {
  

        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderDetails),
    })
    .then(response => response.json()) // Convert the response to JSON
    .then(data => {
        console.log('Data:', data); // Log data to check the response
        if (data.message === 'Order placed successfully!') {
            alert('Order placed successfully!');
            localStorage.removeItem('cart');
            window.location.href = 'index.html';
        } else {
            alert('Error placing order. Please try again.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Error placing order. Please try again.');
    });
});

// Initial call to display cart data
displayCartSummary();