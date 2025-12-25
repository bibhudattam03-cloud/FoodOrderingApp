// ============================================
// CHECKOUT.JS - Checkout Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeCheckout();
    updateCartCount();
});

function initializeCheckout() {
    displayOrderSummary();
    setupPaymentMethods();
    setupCheckoutForm();
}

// Display Order Summary
function displayOrderSummary() {
    const summaryContainer = document.getElementById('order-summary-items');
    if (!summaryContainer) return;
    
    summaryContainer.innerHTML = '';
    
    cart.items.forEach(item => {
        const itemSummary = document.createElement('div');
        itemSummary.className = 'd-flex justify-content-between mb-2';
        itemSummary.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        `;
        summaryContainer.appendChild(itemSummary);
    });
    
    updateCheckoutTotals();
}

// Update Checkout Totals
function updateCheckoutTotals() {
    const subtotal = cart.getSubtotal();
    const tax = cart.getTax();
    let delivery = cart.getDeliveryFee();
    
    // Get delivery method
    const deliveryMethod = document.querySelector('input[name="delivery"]:checked');
    if (deliveryMethod) {
        if (deliveryMethod.value === 'express') {
            delivery = 4.99;
        } else if (deliveryMethod.value === 'pickup') {
            delivery = 0;
        }
    }
    
    const discount = parseFloat(localStorage.getItem('discount')) || 0;
    const total = subtotal + tax + delivery - discount;
    
    document.getElementById('summary-subtotal').textContent = formatPrice(subtotal);
    document.getElementById('summary-delivery').textContent = formatPrice(delivery);
    document.getElementById('summary-tax').textContent = formatPrice(tax);
    document.getElementById('summary-total').textContent = formatPrice(total);
}

// Setup Payment Methods
function setupPaymentMethods() {
    const paymentRadios = document.querySelectorAll('input[name="payment"]');
    const cardDetails = document.getElementById('card-details');
    
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'credit') {
                cardDetails.style.display = 'block';
                // Make card fields required
                document.getElementById('card-name').required = true;
                document.getElementById('card-number').required = true;
                document.getElementById('expiry-date').required = true;
                document.getElementById('cvv').required = true;
            } else {
                cardDetails.style.display = 'none';
                // Make card fields not required
                document.getElementById('card-name').required = false;
                document.getElementById('card-number').required = false;
                document.getElementById('expiry-date').required = false;
                document.getElementById('cvv').required = false;
            }
        });
    });
    
    // Set initial state
    if (document.getElementById('credit-card').checked) {
        cardDetails.style.display = 'block';
    } else {
        cardDetails.style.display = 'none';
    }
}

// Setup Checkout Form
function setupCheckoutForm() {
    // Delivery method change
    const deliveryRadios = document.querySelectorAll('input[name="delivery"]');
    deliveryRadios.forEach(radio => {
        radio.addEventListener('change', updateCheckoutTotals);
    });
    
    // Place Order Button
    const placeOrderBtn = document.getElementById('place-order-btn');
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', handlePlaceOrder);
    }
}

// Handle Place Order
function handlePlaceOrder(e) {
    e.preventDefault();
    
    // Validate form
    const addressForm = document.getElementById('address-form');
    if (!addressForm.checkValidity()) {
        addressForm.reportValidity();
        return;
    }
    
    // Validate payment if credit card is selected
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    if (paymentMethod === 'credit') {
        const cardForm = document.getElementById('card-details');
        if (!validateCardForm()) {
            showNotification('Please fill in all card details', 'danger');
            return;
        }
    }
    
    // Create order
    const order = createOrder();
    
    if (order) {
        // Save order to localStorage
        saveOrder(order);
        
        // Clear cart
        cart.clear();
        localStorage.removeItem('discount');
        
        // Show success message and redirect
        showNotification('Order placed successfully!', 'success');
        
        setTimeout(() => {
            window.location.href = 'order-confirmation.html?orderId=' + order.id;
        }, 1500);
    }
}

// Validate Card Form
function validateCardForm() {
    const cardNumber = document.getElementById('card-number').value;
    const expiry = document.getElementById('expiry-date').value;
    const cvv = document.getElementById('cvv').value;
    
    // Simple validation
    if (cardNumber.replace(/\s/g, '').length < 13) return false;
    if (!/^\d{2}\/\d{2}$/.test(expiry)) return false;
    if (!/^\d{3,4}$/.test(cvv)) return false;
    
    return true;
}

// Create Order Object
function createOrder() {
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const zipCode = document.getElementById('zip-code').value;
    const notes = document.getElementById('order-notes').value;
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const deliveryMethod = document.querySelector('input[name="delivery"]:checked').value;
    
    if (!firstName || !lastName || !email || !phone || !address || !city || !zipCode) {
        showNotification('Please fill in all required fields', 'danger');
        return null;
    }
    
    const order = {
        id: generateOrderId(),
        customer: firstName + ' ' + lastName,
        email: email,
        phone: phone,
        deliveryAddress: address + ' | ' + city + ' | ' + zipCode,
        items: cart.items.map(item => ({
            id: item.id,
            name: item.name,
            quantity: item.quantity,
            price: item.price,
            specialRequests: item.specialRequests
        })),
        subtotal: cart.getSubtotal(),
        tax: cart.getTax(),
        deliveryFee: deliveryMethod === 'pickup' ? 0 : (deliveryMethod === 'express' ? 4.99 : 2.99),
        discount: parseFloat(localStorage.getItem('discount')) || 0,
        total: cart.getTotal(),
        paymentMethod: paymentMethod,
        deliveryMethod: deliveryMethod,
        notes: notes,
        status: 'Confirmed',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString()
    };
    
    return order;
}

// Save Order
function saveOrder(order) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('lastOrder', JSON.stringify(order));
}

// Update cart count on load
window.addEventListener('load', function() {
    updateCartCount();
});
