# FoodHub - Online Food Ordering Application

A fully responsive web-based food ordering platform built with HTML, CSS, JavaScript, and Bootstrap. This application provides a seamless experience for customers to browse menus, place orders, and manage their accounts, with an admin dashboard for restaurant management.

## Features

### For Customers

- **Menu Browsing**: Browse food items categorized by type (Pizza, Burgers, Pasta, Desserts, Beverages)
- **Search & Filter**: Find items quickly with search functionality and category filters
- **Shopping Cart**: Add items to cart, manage quantities, apply promo codes
- **Checkout**: Complete checkout with delivery address, delivery method, and payment selection
- **Order Confirmation**: View order details and estimated delivery time
- **User Profile**: Manage profile information, view order history, saved addresses, and payment methods
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Promo Codes**: Apply discount codes (SAVE10, SAVE15, SAVE20, WELCOME) at checkout

### For Administrators

- **Order Management**: View all orders with status tracking and updates
- **Menu Management**: Add, edit, or delete menu items
- **User Management**: View user list and order history
- **Statistics Dashboard**: View key metrics including total orders, revenue, users, and pending orders
- **Top Items Tracking**: See most popular items ordered
- **Activity Feed**: Monitor recent orders and activities

## Project Structure

```
OnlineFoodOrderingApp/
├── index.html                      # Home page
├── css/
│   └── style.css                   # Main stylesheet
├── js/
│   ├── data.js                     # Data layer & utility functions
│   ├── app.js                      # Home page functionality
│   ├── menu.js                     # Menu page functionality
│   ├── cart.js                     # Cart page functionality
│   ├── checkout.js                 # Checkout functionality
│   ├── admin.js                    # Admin dashboard
│   ├── profile.js                  # User profile management
│   └── confirmation.js             # Order confirmation
├── pages/
│   ├── menu.html                   # Menu browsing
│   ├── cart.html                   # Shopping cart
│   ├── checkout.html               # Checkout process
│   ├── profile.html                # User profile
│   ├── admin.html                  # Admin dashboard
│   ├── about.html                  # About page
│   └── order-confirmation.html    # Order confirmation
└── README.md                       # This file
```

## Technology Stack

- **HTML5**: Semantic markup and structure
- **CSS3**: Responsive design with custom animations
- **JavaScript (ES6+)**: Dynamic functionality and data management
- **Bootstrap 5.3**: Responsive grid and UI components
- **Font Awesome 6.4**: Icon library
- **LocalStorage API**: Client-side data persistence

## Key Classes and Functions

### Data Layer (`js/data.js`)

#### Cart Class

```javascript
// Methods
addItem(item, quantity, specialRequests); // Add item to cart
removeItem(itemId); // Remove item from cart
updateQuantity(itemId, quantity); // Update item quantity
getSubtotal(); // Calculate subtotal
getTax(); // Calculate tax (8%)
getDeliveryFee(); // Get delivery fee
getTotal(); // Calculate total price
clear(); // Clear cart
loadFromLocalStorage(); // Load from storage
saveToLocalStorage(); // Save to storage
```

#### User Class

```javascript
// Methods
login(email, password); // User login
logout(); // User logout
isLoggedIn(); // Check login status
getCurrentUser(); // Get current user data
updateProfile(data); // Update user profile
```

#### Utility Functions

```javascript
formatPrice(price); // Format price as currency
formatDate(dateString); // Format date
generateOrderId(); // Generate unique order ID
showNotification(message, type); // Show toast notification
updateCartCount(); // Update cart badge count
```

## How to Use

### Installation & Setup

1. Clone or download the project
2. Open `index.html` in a web browser
3. No server or installation required - it runs entirely in the browser!

### User Flow

1. **Browse Menu**

   - Click "Menu" in navigation
   - Use category filters or search to find items
   - Click "Add to Cart" on desired items

2. **Manage Cart**

   - Click "Cart" to view items
   - Adjust quantities or remove items
   - Apply promo code (e.g., SAVE10)
   - Click "Checkout"

3. **Complete Order**

   - Enter delivery address
   - Select delivery method (Standard/Express/Pickup)
   - Choose payment method (Credit Card/PayPal/COD)
   - Review order summary
   - Click "Place Order"

4. **View Confirmation**
   - See order details and estimated delivery time
   - Access order history in Profile

### Admin Access

1. Click "Admin" in navigation
2. View orders, manage menu items, users, and statistics
3. Use tabs to switch between different sections

### Available Promo Codes

- `SAVE10` - 10% discount
- `SAVE15` - 15% discount
- `SAVE20` - 20% discount
- `WELCOME` - 5% discount

## Data Persistence

The application uses **LocalStorage** to persist:

- Shopping cart items
- User profile information
- Order history
- User preferences
- Promo code discounts

All data is stored locally in the browser and persists across sessions.

## Menu Items

The application includes 15 pre-loaded menu items:

- **Pizza**: Margherita, Pepperoni, Veggie Deluxe
- **Burgers**: Classic Burger, Cheese Burger, Bacon Burger
- **Pasta**: Spaghetti, Fettuccine, Penne Arrabbiata
- **Desserts**: Chocolate Cake, Ice Cream, Cheesecake
- **Beverages**: Coffee, Soft Drink, Iced Tea

## Responsive Breakpoints

- **Desktop**: Full layout (> 1024px)
- **Tablet**: Optimized for 768px - 1024px
- **Mobile**: Single column layout (< 768px)

## Features Implementation Details

### Order Status Tracking

Orders have the following status options:

- **Confirmed**: New order placed
- **Preparing**: Being prepared by restaurant
- **Out for Delivery**: On the way
- **Delivered**: Successfully delivered
- **Cancelled**: Order cancelled

### Delivery Methods

- **Standard**: 45 minutes, $2.99 fee
- **Express**: 30 minutes, $4.99 fee
- **Pickup**: Immediate, $0 fee

### Payment Methods

- **Credit Card**: Full validation with card format checking
- **PayPal**: Simulated payment
- **Cash on Delivery**: Pay at delivery

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

1. **Backend Integration**: Connect to Node.js/Express or similar backend
2. **Database**: Replace LocalStorage with database (MongoDB, Firebase)
3. **Real Payment Gateway**: Integrate Stripe or PayPal API
4. **Real-time Tracking**: WebSocket integration for live order tracking
5. **User Authentication**: Secure login with JWT tokens
6. **Email Notifications**: Order confirmation and status updates
7. **Reviews & Ratings**: Customer reviews for items and restaurants
8. **Multi-language Support**: i18n implementation
9. **Push Notifications**: Browser push notifications
10. **Progressive Web App**: PWA support for offline functionality

## Performance Considerations

- Lazy loading for images (recommended)
- CSS animations optimized for 60fps
- Event delegation for dynamic content
- Efficient LocalStorage usage
- Minified CSS and JavaScript (for production)

## Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Form validation with error messages

## License

This project is open source and available for educational purposes.

## Support

For issues or feature requests, please contact: info@foodhub.com

---

**Happy Ordering! 🍕🍔🍝**
