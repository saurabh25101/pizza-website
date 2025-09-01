 // Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function changeSlide() {
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        if (index === currentSlide) {
            slide.classList.add('active');
        }
    });
    currentSlide = (currentSlide + 1) % slides.length;
}

setInterval(changeSlide, 3000);
changeSlide();

// Add to Cart
function addToCart(name, price, image) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price, image, quantity: 1 });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${name} added to cart!`);
}

// Total Price Calculation
function calculateTotalPrice(cart) {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

// Place Order
function placeOrder() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }

    const orderDetails = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        cart,
        totalPrice: calculateTotalPrice(cart),
    };

    fetch('http://localhost:3003/place-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderDetails),
    })
        .then((res) => res.json())
        .then((data) => {
            alert('Order placed successfully!');
            localStorage.removeItem('cart');
        })
        .catch((err) => {
            console.error('Error:', err);
            alert('Order failed!');
        });
}
