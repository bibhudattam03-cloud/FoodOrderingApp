// ============================================
// ADMIN.JS - Admin Panel Functionality with Login
// ============================================

// Admin credentials (in production, this should be server-side)
const ADMIN_CREDENTIALS = {
    email: 'admin@gmail.com',
    password: 'admin123'
};

document.addEventListener('DOMContentLoaded', function() {
    checkAdminSession();
    initializeLoginForm();
});

// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================

// Check if admin is logged in
function checkAdminSession() {
    const isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    const loginSection = document.getElementById('login-section');
    const adminNav = document.getElementById('admin-nav');
    const adminPanel = document.getElementById('admin-panel');
    
    if (!isLoggedIn) {
        // Show login form
        loginSection.classList.remove('d-none');
        if (adminNav) adminNav.classList.add('d-none');
        if (adminPanel) adminPanel.classList.add('d-none');
    } else {
        // Show admin panel
        loginSection.classList.add('d-none');
        if (adminNav) adminNav.classList.remove('d-none');
        if (adminPanel) adminPanel.classList.remove('d-none');
        initializeAdminPanel();
    }
}

// Initialize login form
function initializeLoginForm() {
    const loginForm = document.getElementById('login-form');
    if (!loginForm) return;
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('login-error');
        
        if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
            // Successful login
            localStorage.setItem('adminLoggedIn', 'true');
            localStorage.setItem('adminLoginTime', new Date().getTime());
            errorDiv.classList.add('d-none');
            
            // Reload page to show admin panel
            location.reload();
        } else {
            // Failed login
            errorDiv.textContent = 'Invalid email or password. Please try again.';
            errorDiv.classList.remove('d-none');
            document.getElementById('password').value = '';
        }
    });
}

function initializeAdminPanel() {
    displayOrders();
    displayMenuItems();
    displayUsers();
    displayStatistics();
    setupAdminEventListeners();
}

// Display Orders
function displayOrders() {
    const container = document.getElementById('orders-table');
    if (!container) return;
    
    const allOrders = JSON.parse(localStorage.getItem('orders')) || orders;
    container.innerHTML = '';
    
    if (allOrders.length === 0) {
        container.innerHTML = '<tr><td colspan="7" class="text-center">No orders yet</td></tr>';
        return;
    }
    
    allOrders.forEach(order => {
        const row = document.createElement('tr');
        const itemsList = order.items.map(i => `${i.name} (x${i.quantity})`).join(', ');
        const statusClass = `status-${order.status.toLowerCase()}`;
        
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td><small>${itemsList}</small></td>
            <td>${formatPrice(order.total)}</td>
            <td><span class="status-badge ${statusClass}">${order.status}</span></td>
            <td>${formatDate(order.date)}</td>
            <td>
                <button class="btn btn-sm btn-info view-order" data-order-id="${order.id}">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-sm btn-warning update-status" data-order-id="${order.id}">
                    <i class="fas fa-edit"></i> Update
                </button>
            </td>
        `;
        
        container.appendChild(row);
    });
}

// Display Menu Items in Admin
function displayMenuItems() {
    const container = document.getElementById('menu-items-table');
    if (!container) return;
    
    container.innerHTML = '';
    
    menuItems.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>${formatPrice(item.price)}</td>
            <td>${item.description}</td>
            <td>
                <button class="btn btn-sm btn-warning edit-item" data-item-id="${item.id}">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-danger delete-item" data-item-id="${item.id}">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </td>
        `;
        
        container.appendChild(row);
    });
}

// Display Users in Admin
function displayUsers() {
    const container = document.getElementById('users-table');
    if (!container) return;
    
    container.innerHTML = '';
    
    users.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.orders}</td>
            <td>${formatPrice(user.totalSpent)}</td>
            <td>${formatDate(user.joined)}</td>
            <td>
                <button class="btn btn-sm btn-info view-user" data-user-id="${user.id}">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-sm btn-danger remove-user" data-user-id="${user.id}">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </td>
        `;
        
        container.appendChild(row);
    });
}

// Display Statistics
function displayStatistics() {
    const allOrders = JSON.parse(localStorage.getItem('orders')) || orders;
    
    // Calculate statistics
    const totalOrders = allOrders.length;
    const totalRevenue = allOrders.reduce((sum, order) => sum + order.total, 0);
    const totalUsers = users.length;
    const pendingOrders = allOrders.filter(o => o.status === 'Preparing' || o.status === 'Out for Delivery').length;
    
    // Top items
    const itemCounts = {};
    allOrders.forEach(order => {
        order.items.forEach(item => {
            itemCounts[item.name] = (itemCounts[item.name] || 0) + item.quantity;
        });
    });
    
    const topItems = Object.entries(itemCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    // Update UI
    document.getElementById('stat-total-orders').textContent = totalOrders;
    document.getElementById('stat-total-revenue').textContent = formatPrice(totalRevenue);
    document.getElementById('stat-total-users').textContent = totalUsers;
    document.getElementById('stat-pending-orders').textContent = pendingOrders;
    
    // Display top items
    const topItemsList = document.getElementById('top-items-list');
    if (topItemsList) {
        topItemsList.innerHTML = topItems.map((item, index) => `
            <div class="mb-2">
                <span class="badge bg-primary">${index + 1}</span>
                <span class="ms-2">${item[0]}</span>
                <span class="float-end fw-bold">${item[1]} orders</span>
            </div>
        `).join('');
    }
    
    // Display recent activity
    const activityList = document.getElementById('activity-list');
    if (activityList) {
        const recentOrders = allOrders.slice(-5).reverse();
        activityList.innerHTML = recentOrders.map(order => `
            <div class="mb-2 pb-2 border-bottom">
                <small class="text-muted">${formatDate(order.date)}</small>
                <p class="mb-0"><strong>${order.customer}</strong> placed order #${order.id}</p>
                <small class="text-muted">${formatPrice(order.total)}</small>
            </div>
        `).join('');
    }
}

// Setup Admin Event Listeners
function setupAdminEventListeners() {
    // Save new item
    const saveItemBtn = document.getElementById('save-item-btn');
    if (saveItemBtn) {
        saveItemBtn.addEventListener('click', function() {
            const name = document.getElementById('item-name').value;
            const category = document.getElementById('item-category').value;
            const price = parseFloat(document.getElementById('item-price').value);
            const description = document.getElementById('item-description').value;
            const image = document.getElementById('item-image').value;
            
            if (name && category && price && description && image) {
                const newItem = {
                    id: Math.max(...menuItems.map(i => i.id)) + 1,
                    name,
                    category,
                    price,
                    description,
                    image,
                    rating: 4.0,
                    reviews: 0,
                    available: true
                };
                
                menuItems.push(newItem);
                
                // Reset form
                document.getElementById('add-item-form').reset();
                
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('addItemModal'));
                modal.hide();
                
                // Refresh menu items display
                displayMenuItems();
                
                showNotification('Item added successfully!', 'success');
            } else {
                showNotification('Please fill in all fields', 'danger');
            }
        });
    }
    
    // Delete item
    document.addEventListener('click', function(e) {
        if (e.target.closest('.delete-item')) {
            const itemId = parseInt(e.target.closest('.delete-item').dataset.itemId);
            if (confirm('Are you sure you want to delete this item?')) {
                const index = menuItems.findIndex(i => i.id === itemId);
                if (index > -1) {
                    menuItems.splice(index, 1);
                    displayMenuItems();
                    showNotification('Item deleted successfully', 'success');
                }
            }
        }
    });
    
    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('adminLoggedIn');
                localStorage.removeItem('adminLoginTime');
                location.reload();
            }
        });
    }
}

// Update cart count on load
window.addEventListener('load', function() {
    updateCartCount();
});
