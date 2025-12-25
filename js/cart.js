// ============================================
// CART.JS - Shopping Cart Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeCartPage();
    updateCartCount();
});

function initializeCartPage() {
    displayCartItems();
    updateOrderSummary();
    setupEventListeners();
}

// Display Cart Items
function displayCartItems() {
    const container = document.getElementById('cart-items');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (cart.items.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <a href="menu.html" class="btn btn-primary mt-3">Continue Shopping</a>
            </div>
        `;
        document.getElementById('checkout-btn').disabled = true;
        return;
    }
    
    document.getElementById('checkout-btn').disabled = false;
    
    cart.items.forEach(item => {
        const cartItemElement = createCartItemElement(item);
        container.appendChild(cartItemElement);
    });
}

// Create Cart Item Element
function createCartItemElement(item) {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-details">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">${formatPrice(item.price)}</div>
            ${item.specialRequests ? `<small class="text-muted">Notes: ${item.specialRequests}</small>` : ''}
        </div>
        <div class="quantity-control">
            <button class="btn btn-sm btn-outline-secondary decrease-qty" data-item-id="${item.id}">
                <i class="fas fa-minus"></i>
            </button>
            <input type="number" class="form-control form-control-sm" value="${item.quantity}" 
                   min="1" data-item-id="${item.id}" style="width: 60px; text-align: center;" readonly>
            <button class="btn btn-sm btn-outline-secondary increase-qty" data-item-id="${item.id}">
                <i class="fas fa-plus"></i>
            </button>
        </div>
        <div style="text-align: right; min-width: 100px;">
            <div class="fw-bold">${formatPrice(item.price * item.quantity)}</div>
            <button class="btn btn-sm btn-danger remove-item" data-item-id="${item.id}">
                <i class="fas fa-trash"></i> Remove
            </button>
        </div>
    `;
    
    return div;
}

// Update Order Summary
function updateOrderSummary() {
    const subtotal = cart.getSubtotal();
    const tax = cart.getTax();
    const delivery = cart.getDeliveryFee();
    const total = cart.getTotal();
    
    const elements = {
        subtotal: document.getElementById('subtotal'),
        deliveryFee: document.getElementById('delivery-fee'),
        tax: document.getElementById('tax'),
        total: document.getElementById('total')
    };
    
    if (elements.subtotal) elements.subtotal.textContent = formatPrice(subtotal);
    if (elements.deliveryFee) elements.deliveryFee.textContent = formatPrice(delivery);
    if (elements.tax) elements.tax.textContent = formatPrice(tax);
    if (elements.total) elements.total.textContent = formatPrice(total);
}

// Setup Event Listeners
function setupEventListeners() {
    // Increase Quantity
    document.addEventListener('click', function(e) {
        if (e.target.closest('.increase-qty')) {
            const itemId = parseInt(e.target.closest('.increase-qty').dataset.itemId);
            const item = cart.items.find(i => i.id === itemId);
            if (item) {
                cart.updateQuantity(itemId, item.quantity + 1);
                displayCartItems();
                updateOrderSummary();
                updateCartCount();
            }
        }
    });
    
    // Decrease Quantity
    document.addEventListener('click', function(e) {
        if (e.target.closest('.decrease-qty')) {
            const itemId = parseInt(e.target.closest('.decrease-qty').dataset.itemId);
            const item = cart.items.find(i => i.id === itemId);
            if (item && item.quantity > 1) {
                cart.updateQuantity(itemId, item.quantity - 1);
                displayCartItems();
                updateOrderSummary();
                updateCartCount();
            }
        }
    });
    
    // Remove Item
    document.addEventListener('click', function(e) {
        if (e.target.closest('.remove-item')) {
            const itemId = parseInt(e.target.closest('.remove-item').dataset.itemId);
            const item = cart.items.find(i => i.id === itemId);
            if (item) {
                cart.removeItem(itemId);
                displayCartItems();
                updateOrderSummary();
                updateCartCount();
                showNotification(`${item.name} removed from cart`, 'info');
            }
        }
    });
    
    // Apply Promo Code
    const applyPromoBtn = document.getElementById('apply-promo');
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', function() {
            const promoCode = document.getElementById('promo-code').value.trim();
            applyPromoCode(promoCode);
        });
    }
    
    // Checkout Button
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cart.items.length > 0) {
                window.location.href = 'checkout.html';
            } else {
                showNotification('Your cart is empty', 'warning');
            }
        });
    }
}

// Apply Promo Code
function applyPromoCode(code) {
    const validCodes = {
        'SAVE10': 0.10,
        'SAVE15': 0.15,
        'SAVE20': 0.20,
        'WELCOME': 0.05
    };
    
    if (validCodes[code]) {
        const discount = cart.getSubtotal() * validCodes[code];
        localStorage.setItem('discount', discount);
        showNotification(`Promo code applied! You saved ${formatPrice(discount)}`, 'success');
        
        // Update total with discount
        const total = cart.getTotal() - discount;
        const totalElement = document.getElementById('total');
        if (totalElement) totalElement.textContent = formatPrice(total);
    } else {
        showNotification('Invalid promo code', 'danger');
    }
}

// Update cart count on load
window.addEventListener('load', function() {
    updateCartCount();
});
