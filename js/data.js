// ============================================
// FOOD ORDERING APP - DATA FILE
// ============================================

// Sample Menu Items Data
const menuItems = [
    {
        id: 1,
        name: "Classic Margherita Pizza",
        category: "pizza",
        price: 12.99,
        description: "Traditional pizza with tomato sauce, mozzarella, and fresh basil",
        image: "https://via.placeholder.com/250x200?text=Margherita+Pizza",
        rating: 4.5,
        reviews: 234,
        available: true
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        category: "pizza",
        price: 14.99,
        description: "Pizza topped with mozzarella and pepperoni",
        image: "https://via.placeholder.com/250x200?text=Pepperoni+Pizza",
        rating: 4.6,
        reviews: 189,
        available: true
    },
    {
        id: 3,
        name: "Veggie Delight Pizza",
        category: "pizza",
        price: 13.99,
        description: "Loaded with fresh vegetables including bell peppers, mushrooms, and olives",
        image: "https://via.placeholder.com/250x200?text=Veggie+Pizza",
        rating: 4.3,
        reviews: 156,
        available: true
    },
    {
        id: 4,
        name: "Classic Burger",
        category: "burger",
        price: 9.99,
        description: "Juicy beef patty with lettuce, tomato, onion, and special sauce",
        image: "https://via.placeholder.com/250x200?text=Burger",
        rating: 4.4,
        reviews: 267,
        available: true
    },
    {
        id: 5,
        name: "Double Cheeseburger",
        category: "burger",
        price: 12.99,
        description: "Two beef patties with double cheese and all the fixings",
        image: "https://via.placeholder.com/250x200?text=Cheeseburger",
        rating: 4.7,
        reviews: 312,
        available: true
    },
    {
        id: 6,
        name: "Bacon Burger",
        category: "burger",
        price: 11.99,
        description: "Beef patty with crispy bacon, cheese, and special burger sauce",
        image: "https://via.placeholder.com/250x200?text=Bacon+Burger",
        rating: 4.6,
        reviews: 198,
        available: true
    },
    {
        id: 7,
        name: "Spaghetti Carbonara",
        category: "pasta",
        price: 11.99,
        description: "Creamy pasta with bacon, eggs, and parmesan cheese",
        image: "https://via.placeholder.com/250x200?text=Carbonara",
        rating: 4.5,
        reviews: 145,
        available: true
    },
    {
        id: 8,
        name: "Penne Arrabbiata",
        category: "pasta",
        price: 10.99,
        description: "Spicy tomato sauce pasta with garlic and red chili",
        image: "https://via.placeholder.com/250x200?text=Arrabbiata",
        rating: 4.4,
        reviews: 128,
        available: true
    },
    {
        id: 9,
        name: "Fettuccine Alfredo",
        category: "pasta",
        price: 12.99,
        description: "Smooth and creamy alfredo sauce with fettuccine pasta",
        image: "https://via.placeholder.com/250x200?text=Alfredo",
        rating: 4.6,
        reviews: 167,
        available: true
    },
    {
        id: 10,
        name: "Chocolate Cake",
        category: "dessert",
        price: 6.99,
        description: "Rich and moist chocolate cake with chocolate frosting",
        image: "https://via.placeholder.com/250x200?text=Chocolate+Cake",
        rating: 4.8,
        reviews: 456,
        available: true
    },
    {
        id: 11,
        name: "Cheesecake",
        category: "dessert",
        price: 7.99,
        description: "Creamy New York style cheesecake",
        image: "https://via.placeholder.com/250x200?text=Cheesecake",
        rating: 4.7,
        reviews: 234,
        available: true
    },
    {
        id: 12,
        name: "Ice Cream Sundae",
        category: "dessert",
        price: 5.99,
        description: "Vanilla ice cream with chocolate sauce, sprinkles, and whipped cream",
        image: "https://via.placeholder.com/250x200?text=Ice+Cream",
        rating: 4.6,
        reviews: 389,
        available: true
    },
    {
        id: 13,
        name: "Coca Cola",
        category: "beverage",
        price: 2.99,
        description: "Classic cola soft drink",
        image: "https://via.placeholder.com/250x200?text=Coca+Cola",
        rating: 4.5,
        reviews: 512,
        available: true
    },
    {
        id: 14,
        name: "Fresh Orange Juice",
        category: "beverage",
        price: 3.99,
        description: "Freshly squeezed orange juice",
        image: "https://via.placeholder.com/250x200?text=Orange+Juice",
        rating: 4.7,
        reviews: 287,
        available: true
    },
    {
        id: 15,
        name: "Iced Coffee",
        category: "beverage",
        price: 4.99,
        description: "Cold brew coffee with ice and cream",
        image: "https://via.placeholder.com/250x200?text=Iced+Coffee",
        rating: 4.6,
        reviews: 198,
        available: true
    }
];

// Sample Orders Data
const orders = [
    {
        id: "ORD-001",
        customer: "John Doe",
        email: "john@example.com",
        items: [
            { name: "Classic Margherita Pizza", quantity: 2, price: 12.99 }
        ],
        amount: 28.97,
        status: "Delivered",
        date: "2025-12-20",
        address: "123 Main St, New York, NY 10001"
    },
    {
        id: "ORD-002",
        customer: "Jane Smith",
        email: "jane@example.com",
        items: [
            { name: "Double Cheeseburger", quantity: 1, price: 12.99 },
            { name: "Iced Coffee", quantity: 2, price: 4.99 }
        ],
        amount: 25.96,
        status: "Preparing",
        date: "2025-12-22",
        address: "456 Oak Ave, Boston, MA 02101"
    },
    {
        id: "ORD-003",
        customer: "Mike Johnson",
        email: "mike@example.com",
        items: [
            { name: "Spaghetti Carbonara", quantity: 1, price: 11.99 }
        ],
        amount: 13.98,
        status: "Out for Delivery",
        date: "2025-12-22",
        address: "789 Pine Rd, Chicago, IL 60601"
    }
];

// Sample Users Data
const users = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        phone: "+1 (555) 123-4567",
        orders: 5,
        totalSpent: 145.50,
        joined: "2025-06-15"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        phone: "+1 (555) 234-5678",
        orders: 12,
        totalSpent: 287.99,
        joined: "2025-05-20"
    },
    {
        id: 3,
        name: "Mike Johnson",
        email: "mike@example.com",
        phone: "+1 (555) 345-6789",
        orders: 3,
        totalSpent: 89.47,
        joined: "2025-11-10"
    }
];

// Shopping Cart Management
class Cart {
    constructor() {
        this.items = this.loadFromLocalStorage();
    }

    addItem(item, quantity = 1, specialRequests = "") {
        const existingItem = this.items.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                ...item,
                quantity,
                specialRequests
            });
        }
        
        this.saveToLocalStorage();
        return this;
    }

    removeItem(itemId) {
        this.items = this.items.filter(item => item.id !== itemId);
        this.saveToLocalStorage();
        return this;
    }

    updateQuantity(itemId, quantity) {
        const item = this.items.find(cartItem => cartItem.id === itemId);
        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.removeItem(itemId);
            } else {
                this.saveToLocalStorage();
            }
        }
        return this;
    }

    getSubtotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getTax() {
        return this.getSubtotal() * 0.08; // 8% tax
    }

    getDeliveryFee() {
        return this.items.length > 0 ? 2.99 : 0;
    }

    getTotal() {
        return this.getSubtotal() + this.getTax() + this.getDeliveryFee();
    }

    clear() {
        this.items = [];
        this.saveToLocalStorage();
        return this;
    }

    saveToLocalStorage() {
        localStorage.setItem('cart', JSON.stringify(this.items));
    }

    loadFromLocalStorage() {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }
}

// User Authentication Management
class User {
    constructor() {
        this.currentUser = this.loadFromLocalStorage();
    }

    login(email, password) {
        // Simulated login
        const user = {
            id: 1,
            name: "Test User",
            email: email,
            phone: "+1 (555) 000-0000",
            address: "123 Test St",
            joined: new Date().toISOString().split('T')[0]
        };
        
        this.currentUser = user;
        this.saveToLocalStorage();
        return user;
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    updateProfile(userData) {
        if (this.currentUser) {
            this.currentUser = { ...this.currentUser, ...userData };
            this.saveToLocalStorage();
        }
        return this.currentUser;
    }

    saveToLocalStorage() {
        if (this.currentUser) {
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        }
    }

    loadFromLocalStorage() {
        const saved = localStorage.getItem('currentUser');
        return saved ? JSON.parse(saved) : null;
    }
}

// Initialize Global Variables
const cart = new Cart();
const user = new User();

// Utility Functions
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price);
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function generateOrderId() {
    return 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

function showNotification(message, type = 'success') {
    const alertClass = `alert-${type}`;
    const alertHtml = `
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert" style="position: fixed; top: 80px; right: 20px; z-index: 9999; min-width: 300px;">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', alertHtml);
    
    setTimeout(() => {
        const alert = document.querySelector('.alert');
        if (alert) {
            alert.remove();
        }
    }, 4000);
}

function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => {
        el.textContent = cart.getItemCount();
    });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { 
        menuItems, 
        orders, 
        users, 
        cart, 
        user, 
        formatPrice, 
        formatDate, 
        generateOrderId,
        showNotification,
        updateCartCount
    };
}
