// ============================================
// PROFILE.JS - User Profile Management
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeProfilePage();
});

function initializeProfilePage() {
    displayUserProfile();
    displayOrderHistory();
    setupProfileEventListeners();
}

// Display User Profile
function displayUserProfile() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser')) || user;
    
    // Display profile info
    document.getElementById('profile-name').textContent = currentUser.name || 'Guest User';
    document.getElementById('profile-email').textContent = currentUser.email || 'guest@example.com';
    document.getElementById('profile-phone').textContent = currentUser.phone || 'Not provided';
    document.getElementById('profile-joined').textContent = 'Joined on ' + (currentUser.joined || '2024');
    
    // Display in form
    document.getElementById('profile-first-name').value = currentUser.name ? currentUser.name.split(' ')[0] : '';
    document.getElementById('profile-last-name').value = currentUser.name ? currentUser.name.split(' ')[1] || '' : '';
    document.getElementById('profile-email-form').value = currentUser.email || '';
    document.getElementById('profile-phone-form').value = currentUser.phone || '';
    
    // Display addresses
    const addressContainer = document.getElementById('addresses-list');
    if (addressContainer) {
        if (currentUser.addresses && currentUser.addresses.length > 0) {
            addressContainer.innerHTML = currentUser.addresses.map((addr, index) => `
                <div class="card mb-2">
                    <div class="card-body">
                        <h6 class="card-title">${addr.label}</h6>
                        <p class="card-text">
                            ${addr.street}<br>
                            ${addr.city}, ${addr.state} ${addr.zip}
                        </p>
                        <button class="btn btn-sm btn-warning edit-address" data-index="${index}">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-sm btn-danger delete-address" data-index="${index}">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `).join('');
        } else {
            addressContainer.innerHTML = '<p class="text-muted">No saved addresses. Add one now!</p>';
        }
    }
    
    // Display payment methods
    const paymentContainer = document.getElementById('payments-list');
    if (paymentContainer) {
        if (currentUser.payments && currentUser.payments.length > 0) {
            paymentContainer.innerHTML = currentUser.payments.map((payment, index) => `
                <div class="card mb-2">
                    <div class="card-body">
                        <h6 class="card-title">${payment.type === 'credit' ? 'Credit Card' : 'PayPal'}</h6>
                        <p class="card-text">
                            ${payment.type === 'credit' ? '•••• •••• •••• ' + payment.last4 : payment.email}
                        </p>
                        <button class="btn btn-sm btn-danger delete-payment" data-index="${index}">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            `).join('');
        } else {
            paymentContainer.innerHTML = '<p class="text-muted">No saved payment methods.</p>';
        }
    }
}

// Display Order History
function displayOrderHistory() {
    const allOrders = JSON.parse(localStorage.getItem('orders')) || orders;
    const container = document.getElementById('order-history-table');
    
    if (!container) return;
    
    container.innerHTML = '';
    
    if (allOrders.length === 0) {
        container.innerHTML = '<tr><td colspan="6" class="text-center">No orders yet. Start shopping!</td></tr>';
        return;
    }
    
    allOrders.forEach(order => {
        const row = document.createElement('tr');
        const itemsList = order.items.map(i => i.name).join(', ');
        const statusClass = `status-${order.status.toLowerCase()}`;
        
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${itemsList}</td>
            <td>${formatPrice(order.total)}</td>
            <td><span class="status-badge ${statusClass}">${order.status}</span></td>
            <td>${formatDate(order.date)}</td>
            <td>
                <button class="btn btn-sm btn-info view-order-detail" data-order-id="${order.id}">
                    <i class="fas fa-eye"></i> View
                </button>
            </td>
        `;
        
        container.appendChild(row);
    });
}

// Setup Profile Event Listeners
function setupProfileEventListeners() {
    // Edit Profile
    const editProfileBtn = document.getElementById('edit-profile-btn');
    if (editProfileBtn) {
        editProfileBtn.addEventListener('click', function() {
            const editModal = new bootstrap.Modal(document.getElementById('editProfileModal'));
            editModal.show();
        });
    }
    
    // Save Profile Changes
    const saveProfileBtn = document.getElementById('save-profile-btn');
    if (saveProfileBtn) {
        saveProfileBtn.addEventListener('click', function() {
            const firstName = document.getElementById('profile-first-name').value;
            const lastName = document.getElementById('profile-last-name').value;
            const email = document.getElementById('profile-email-form').value;
            const phone = document.getElementById('profile-phone-form').value;
            
            if (firstName && email) {
                const currentUser = JSON.parse(localStorage.getItem('currentUser')) || user;
                currentUser.name = firstName + ' ' + lastName;
                currentUser.email = email;
                currentUser.phone = phone;
                
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                // Refresh display
                displayUserProfile();
                
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('editProfileModal'));
                modal.hide();
                
                showNotification('Profile updated successfully!', 'success');
            } else {
                showNotification('Please fill in required fields', 'danger');
            }
        });
    }
    
    // Change Password
    const changePasswordBtn = document.getElementById('change-password-btn');
    if (changePasswordBtn) {
        changePasswordBtn.addEventListener('click', function() {
            const passwordModal = new bootstrap.Modal(document.getElementById('changePasswordModal'));
            passwordModal.show();
        });
    }
    
    // Save Password Change
    const savePasswordBtn = document.getElementById('save-password-btn');
    if (savePasswordBtn) {
        savePasswordBtn.addEventListener('click', function() {
            const oldPassword = document.getElementById('old-password').value;
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            
            if (oldPassword && newPassword && confirmPassword) {
                if (newPassword !== confirmPassword) {
                    showNotification('Passwords do not match', 'danger');
                    return;
                }
                
                if (newPassword.length < 6) {
                    showNotification('Password must be at least 6 characters', 'danger');
                    return;
                }
                
                // Update password in localStorage (in production, use backend)
                const currentUser = JSON.parse(localStorage.getItem('currentUser')) || user;
                currentUser.password = newPassword;
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                // Clear form
                document.getElementById('password-form').reset();
                
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('changePasswordModal'));
                modal.hide();
                
                showNotification('Password changed successfully!', 'success');
            } else {
                showNotification('Please fill in all fields', 'danger');
            }
        });
    }
    
    // Notification Preferences
    const notificationCheckboxes = document.querySelectorAll('.notification-preference');
    notificationCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const currentUser = JSON.parse(localStorage.getItem('currentUser')) || user;
            if (!currentUser.preferences) {
                currentUser.preferences = {};
            }
            currentUser.preferences[this.dataset.preference] = this.checked;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            showNotification('Preferences updated', 'success');
        });
    });
    
    // Logout
    const logoutBtn = document.getElementById('logout-profile-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('currentUser');
            window.location.href = '../index.html';
        });
    }
}

// Update cart count on load
window.addEventListener('load', function() {
    updateCartCount();
});
