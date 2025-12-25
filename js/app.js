// ============================================
// MAIN APP.JS - Home Page Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeHomePage();
    updateCartCount();
});

function initializeHomePage() {
    displayPopularItems();
    setupEventListeners();
}

// Display Popular Items on Home Page
function displayPopularItems() {
    const container = document.getElementById('popular-items');
    if (!container) return;
    
    // Get top 6 popular items (sorted by rating)
    const popularItems = menuItems
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);
    
    container.innerHTML = '';
    
    popularItems.forEach(item => {
        const itemCard = createMenuCard(item);
        container.appendChild(itemCard);
    });
}

// Create Menu Card HTML
function createMenuCard(item) {
    const card = document.createElement('div');
    card.className = 'col';
    
    const ratingStars = generateRatingStars(item.rating);
    
    card.innerHTML = `
        <div class="menu-card" data-item-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="w-100">
            <div class="menu-card-body">
                <span class="menu-card-category">${item.category.toUpperCase()}</span>
                <h5 class="menu-card-title">${item.name}</h5>
                <p class="menu-card-description">${item.description}</p>
                <div class="menu-card-rating mb-2">
                    ${ratingStars} <small>(${item.reviews})</small>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="menu-card-price">${formatPrice(item.price)}</span>
                    <button class="btn btn-sm btn-primary add-to-cart-btn" data-item-id="${item.id}">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Generate Rating Stars
function generateRatingStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star text-warning"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt text-warning"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star text-warning"></i>';
    }
    
    return stars;
}

// Setup Event Listeners
function setupEventListeners() {
    // Add to Cart Buttons
    document.addEventListener('click', function(e) {
        if (e.target.closest('.add-to-cart-btn')) {
            const itemId = parseInt(e.target.closest('.add-to-cart-btn').dataset.itemId);
            const item = menuItems.find(i => i.id === itemId);
            
            if (item) {
                // Direct add for home page (no modal)
                cart.addItem(item, 1);
                updateCartCount();
                showNotification(`${item.name} added to cart!`, 'success');
            }
        }
    });
}

// Update Cart Count on Page Load
window.addEventListener('load', function() {
    updateCartCount();
});
