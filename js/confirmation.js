// ============================================
// CONFIRMATION.JS - Order Confirmation Page
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    displayOrderConfirmation();
});

function displayOrderConfirmation() {
    // Get the last order from localStorage
    const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));
    
    if (!lastOrder) {
        document.querySelector('.container').innerHTML = `
            <div class="row justify-content-center">
                <div class="col-lg-8 text-center py-5">
                    <h2>No Order Found</h2>
                    <p class="text-muted">It seems there's no recent order to display.</p>
                    <a href="../index.html" class="btn btn-primary">Back to Home</a>
                </div>
            </div>
        `;
        return;
    }
    
    // Calculate estimated delivery time
    const orderDate = new Date(lastOrder.date);
    const deliveryTime = new Date(orderDate);
    
    // Add time based on delivery method
    if (lastOrder.deliveryMethod === 'Express') {
        deliveryTime.setMinutes(deliveryTime.getMinutes() + 30);
    } else if (lastOrder.deliveryMethod === 'Standard') {
        deliveryTime.setMinutes(deliveryTime.getMinutes() + 45);
    } else {
        deliveryTime.setMinutes(deliveryTime.getMinutes() + 15); // Pickup
    }
    
    // Populate order details
    document.getElementById('order-number').textContent = '#' + lastOrder.id;
    document.getElementById('order-date').textContent = formatDate(lastOrder.date);
    document.getElementById('delivery-time').textContent = deliveryTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('delivery-method').textContent = lastOrder.deliveryMethod;
    
    // Populate items
    const itemsList = document.getElementById('order-items-list');
    itemsList.innerHTML = lastOrder.items.map(item => `
        <div class="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
            <div>
                <h6 class="mb-1">${item.name}</h6>
                <small class="text-muted">Quantity: ${item.quantity}</small>
            </div>
            <div class="text-end">
                <p class="mb-0 fw-bold">${formatPrice(item.price * item.quantity)}</p>
            </div>
        </div>
    `).join('');
    
    // Populate delivery address
    const addressParts = lastOrder.deliveryAddress.split(' | ');
    document.getElementById('delivery-address').textContent = addressParts.join(', ');
    
    // Populate payment method
    const paymentDisplay = lastOrder.paymentMethod === 'credit' ? 'Credit Card' :
                          lastOrder.paymentMethod === 'paypal' ? 'PayPal' : 'Cash on Delivery';
    document.getElementById('payment-method').textContent = paymentDisplay;
    
    // Populate totals
    document.getElementById('order-total').textContent = formatPrice(lastOrder.total);
    document.getElementById('summary-subtotal').textContent = formatPrice(lastOrder.subtotal);
    document.getElementById('summary-tax').textContent = formatPrice(lastOrder.tax);
    document.getElementById('summary-delivery').textContent = formatPrice(lastOrder.deliveryFee);
    document.getElementById('summary-total').textContent = formatPrice(lastOrder.total);
}

// Update cart count on load
window.addEventListener('load', function() {
    updateCartCount();
});
