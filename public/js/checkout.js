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
            const itemTotal = item.price * item.quantity;
            itemElement.innerHTML = `
                <p><strong>${item.name}</strong> - ₹${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Total: ₹${itemTotal.toFixed(2)}</p>
            `;
            cartItemsContainer.appendChild(itemElement);
            totalPrice += itemTotal;
        });
        totalPriceElement.innerText = totalPrice.toFixed(2);
    }
}

// Event listener for form submission
document.getElementById('checkout-form').addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate form inputs
    const name = document.getElementById('name').value.trim();
    const address = document.getElementById('address').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();

    if (!name || !address || !phone || !email) {
        alert('All fields are required.');
        return;
    }

    // Collect form data
    const orderDetails = {
        customerName: name,
        email: email,
        address: address,
        phone: phone,
        paymentMethod: document.getElementById('payment').value,
        items: cart,
        total: parseFloat(document.getElementById('total-price').innerText),
    };

    // Send order details to the backend
    fetch('http://localhost:3003/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderDetails),
    })
    .then(response => response.json())
    .then(data => {
        console.log('Data:', data);
        if (data.message === 'Order placed successfully!') {
             alert(`Order placed! Your tracking ID is: ${data.trackingId}`);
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
document.getElementById('razorpay-button').addEventListener('click', async function () {
    const amount = parseFloat(document.getElementById('total-price').innerText);

    // Pehle server se order create karo
    const res = await fetch('http://localhost:3003/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount })
    });

    const order = await res.json();

    const options = {
        key: "rzp_test_Kt34XG1qD2xm16",  // Tumhari test key id
        amount: order.amount,
        currency: "INR",
        name: "One Plus Pizza",
        description: "Test Payment",
        order_id: order.id,
        handler: function (response) {
            alert("Payment successful!\nPayment ID: " + response.razorpay_payment_id);
            // Payment successful hone ke baad order backend ko bhejna
            // yaha tum apna existing fetch call kar sakte ho order save karne ke liye
        },
        prefill: {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            contact: document.getElementById('phone').value
        },
        theme: {
            color: "#F37254"
        }
    };

    const rzp = new Razorpay(options);
    rzp.open();
});


// Initial call to display cart data
displayCartSummary();



// const cart = JSON.parse(localStorage.getItem('cart')) || [];

// document.getElementById('checkout-form').addEventListener('submit', function(e) {
//   e.preventDefault();

//   const name = document.getElementById('name').value.trim();
//   const address = document.getElementById('address').value.trim();
//   const phone = document.getElementById('phone').value.trim();
//   const email = document.getElementById('email').value.trim();

//   if (!name || !address || !phone || !email) {
//     alert('All fields are required.');
//     return;
//   }

//   const orderDetails = {
//     customerName: name,
//     email: email,
//     address: address,
//     phone: phone,
//     paymentMethod: document.getElementById('payment').value,
//     items: cart,
//     total: parseFloat(document.getElementById('total-price').innerText),
//   };

//   fetch('http://localhost:3003/checkout', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify(orderDetails),
//   })
//   .then(res => res.json())
//   .then(data => {
//     if (data.message === 'Order placed successfully!') {
//       alert(`Order placed! Your tracking ID is: ${data.trackingId}`);
//       localStorage.removeItem('cart');
//       window.location.href = 'index.html';
//     } else {
//       alert('Error placing order. Please try again.');
//     }
//   })
//   .catch(() => {
//     alert('Error placing order. Please try again.');
//   });
// });
