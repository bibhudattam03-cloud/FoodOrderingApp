// ============================================
// MENU.JS - Menu Page Functionality
// ============================================

let currentCategory = 'all';
let filteredItems = [...menuItems];
let selectedItem = null;

document.addEventListener('DOMContentLoaded', function() {
    initializeMenuPage();
    updateCartCount();
});

function initializeMenuPage() {
    displayMenuItems(filteredItems);
    setupFilterButtons();
    setupSearchFunctionality();
    setupAddToCartModal();
}

// Display Menu Items
function displayMenuItems(items) {
    const container = document.getElementById('menu-items');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="empty-state">
                    <i class="fas fa-search"></i>
                    <p>No items found</p>
                </div>
            </div>
        `;
        return;
    }
    
    items.forEach(item => {
        const itemCard = createMenuCard(item);
        container.appendChild(itemCard);
    });
}

// Create Menu Card with Item Details
function createMenuCard(item) {
    const card = document.createElement('div');
    card.className = 'col-md-6 col-lg-4';
    
    const ratingStars = generateRatingStars(item.rating);
    const statusClass = item.available ? '' : 'opacity-50';
    const statusText = item.available ? '' : ' (Out of Stock)';
    
    card.innerHTML = `
        <div class="menu-card ${statusClass}" ${!item.available ? 'style="pointer-events: none;"' : ''}>
            <img src="${item.image}" alt="${item.name}" class="w-100">
            <div class="menu-card-body">
                <span class="menu-card-category">${item.category.toUpperCase()}</span>
                <h5 class="menu-card-title">${item.name}${statusText}</h5>
                <p class="menu-card-description">${item.description}</p>
                <div class="menu-card-rating mb-2">
                    ${ratingStars} <small>(${item.reviews})</small>
                </div>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="menu-card-price">${formatPrice(item.price)}</span>
                    <button class="btn btn-sm btn-primary add-to-cart-btn" data-item-id="${item.id}" ${!item.available ? 'disabled' : ''}>
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Filter Buttons
function setupFilterButtons() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.dataset.category;
            currentCategory = category;
            
            filterItems();
        });
    });
}

// Filter Items by Category
function filterItems() {
    if (currentCategory === 'all') {
        filteredItems = [...menuItems];
    } else {
        filteredItems = menuItems.filter(item => item.category === currentCategory);
    }
    
    displayMenuItems(filteredItems);
    setupAddToCartListeners();
}

// Search Functionality
function setupSearchFunctionality() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

function performSearch() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filterItems();
        return;
    }
    
    filteredItems = menuItems.filter(item => 
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm)
    );
    
    displayMenuItems(filteredItems);
    setupAddToCartListeners();
}

// Add to Cart Modal Setup
function setupAddToCartModal() {
    setupAddToCartListeners();
}

function setupAddToCartListeners() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    
    addToCartButtons.forEach(button => {
        button.removeEventListener('click', handleAddToCart);
        button.addEventListener('click', handleAddToCart);
    });
}

function handleAddToCart(e) {
    e.preventDefault();
    
    const itemId = parseInt(e.target.closest('.add-to-cart-btn').dataset.itemId);
    const item = menuItems.find(i => i.id === itemId);
    
    if (item) {
        selectedItem = item;
        
        // Reset modal form
        document.getElementById('quantity').value = 1;
        document.getElementById('special-requests').value = '';
        
        // Show modal
        const modal = new bootstrap.Modal(document.getElementById('addToCartModal'));
        modal.show();
    }
}

// Confirm Add to Cart from Modal
document.addEventListener('DOMContentLoaded', function() {
    const confirmBtn = document.getElementById('confirm-add-cart');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            if (selectedItem) {
                const quantity = parseInt(document.getElementById('quantity').value);
                const specialRequests = document.getElementById('special-requests').value;
                
                if (quantity > 0) {
                    cart.addItem(selectedItem, quantity, specialRequests);
                    updateCartCount();
                    
                    // Close modal
                    const modal = bootstrap.Modal.getInstance(document.getElementById('addToCartModal'));
                    modal.hide();
                    
                    showNotification(`${selectedItem.name} added to cart!`, 'success');
                }
            }
        });
    }
});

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

// Update cart count on load
window.addEventListener('load', function() {
    updateCartCount();
});
