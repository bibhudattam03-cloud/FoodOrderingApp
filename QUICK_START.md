# 🚀 FoodHub - Quick Start Guide

## Getting Started in 5 Minutes

### 1. **Open the Application**
- Open `index.html` in your web browser
- You'll see the FoodHub homepage with popular items

### 2. **Browse the Menu**
```
Click "Menu" in the navigation bar
↓
You'll see all available food items
↓
Use category buttons to filter (Pizza, Burger, Pasta, etc.)
↓
Use the search bar to find specific items
```

### 3. **Add Items to Cart**
```
Click "Add to Cart" on any item
↓
A modal will appear asking for quantity and special requests
↓
Enter your preferences and click "Add to Cart"
↓
See the cart count increase in the navbar
```

### 4. **Review Your Cart**
```
Click "Cart" in the navigation bar
↓
View all items in your cart with prices
↓
Adjust quantities using +/- buttons
↓
Remove items if needed
```

### 5. **Apply a Promo Code** (Optional)
```
In the cart page, scroll to the promo code section
↓
Enter a valid code:
  - SAVE10 (10% off)
  - SAVE15 (15% off)
  - SAVE20 (20% off)
  - WELCOME (5% off)
↓
See the discount applied to your total
```

### 6. **Checkout**
```
Click "Checkout" button in cart
↓
Enter your delivery address
  - Street Address
  - City
  - ZIP Code
↓
Select delivery method:
  - Standard: 45 min, $2.99
  - Express: 30 min, $4.99
  - Pickup: Free, 15 min
↓
Choose payment method:
  - Credit Card (requires card details)
  - PayPal
  - Cash on Delivery
↓
Review order summary
↓
Click "Place Order"
```

### 7. **Order Confirmation**
```
You'll see your order confirmation page with:
  - Order number
  - Items ordered
  - Delivery address
  - Estimated delivery time
  - Total amount
↓
Click "View My Orders" to see your order history
```

## 🎯 Key Features to Try

### Popular Items
- Homepage shows 6 most popular items
- Click to add directly to cart

### Search & Filter
- Filter by category: Pizza, Burger, Pasta, Dessert, Beverage
- Search by item name or description
- Shows item ratings and number of reviews

### Shopping Cart
- Add special requests for each item (e.g., "extra cheese")
- Quantity controls with +/- buttons
- Remove items anytime
- See running total with tax

### Order Tracking
- Get order confirmation with delivery time
- View order history in your profile
- Track order status (Confirmed, Preparing, Out for Delivery, Delivered)

### User Profile
- View and edit your profile information
- Change password
- Manage saved addresses
- Manage payment methods
- Set notification preferences

## 📱 Testing on Different Devices

### Desktop
- Open in browser at full width
- All features work perfectly
- Sidebar shows clearly

### Tablet
- Resize browser to 768px width
- Responsive layout adjusts automatically
- Navigation collapses to mobile menu

### Mobile
- Resize browser to 480px width
- Single column layout
- Touch-friendly buttons and spacing

## 🧪 Test Scenarios

### Scenario 1: Complete Order
1. Go to Menu
2. Add 2 items to cart
3. Apply "SAVE10" promo code
4. Proceed to checkout
5. Enter delivery address
6. Complete checkout
7. View confirmation

### Scenario 2: Browse & Compare
1. Go to Menu
2. Use category filter to see Burgers
3. Search for "pizza"
4. Filter by "Dessert"
5. Sort by rating (highest first)

### Scenario 3: Update Order
1. Add items to cart
2. Go to Cart
3. Increase quantity of one item
4. Remove one item
5. Apply different promo code
6. See total recalculate

### Scenario 4: Admin Dashboard
1. Click "Admin" in navbar
2. View all orders in Orders tab
3. Add a new menu item in Menu tab
4. View users in Users tab
5. Check statistics on Statistics tab

### Scenario 5: Profile Management
1. Click "Profile" in navbar
2. Click "Edit Profile" to update info
3. View order history
4. Change password
5. Set notification preferences

## 🔄 Data Persistence

Your data is automatically saved to your browser's LocalStorage:
- ✅ Shopping cart persists when you close the browser
- ✅ User profile information is saved
- ✅ Order history is maintained
- ✅ Preferences are remembered

**Note**: Clearing browser cache will delete all stored data

## 📊 Sample Data Available

### Menu Items (15 total)
- Pizza: Margherita, Pepperoni, Veggie Deluxe
- Burgers: Classic, Cheese, Bacon
- Pasta: Spaghetti, Fettuccine, Penne Arrabbiata
- Desserts: Chocolate Cake, Ice Cream, Cheesecake
- Beverages: Coffee, Soft Drink, Iced Tea

### Sample Users
- Admin can see all users and their order history
- Each user has profile information and preferences

### Sample Orders
- Orders appear after checkout
- Can be viewed in profile and admin dashboard

## 💡 Tips & Tricks

### Make Changes Stick
- All changes are saved to LocalStorage automatically
- No need to manually save anything
- Refresh page to see updated data

### Reset Everything
- Open browser Developer Tools (F12)
- Go to Application → LocalStorage
- Clear all FoodHub data
- Refresh page to start fresh

### Test Payment Methods
- Try each payment method (Credit Card, PayPal, COD)
- For credit card, use any format (no real validation)
- See how UI responds to each method

### Try Different Delivery Times
- Different delivery methods show different delivery times
- Express is faster (+$4.99)
- Standard takes longer (+ $2.99)
- Pickup is instant (free)

## 🐛 Troubleshooting

### Cart not showing items?
- Check that items were actually added
- Refresh page - data persists
- Open browser console to check for errors

### Promo code not working?
- Check spelling: SAVE10, SAVE15, SAVE20, WELCOME
- Make sure code is typed correctly (case-sensitive)
- Not all codes may work at same time

### Not seeing order history?
- Go to Profile page
- Click "Orders" tab
- Orders appear here after checkout

### Mobile view not responsive?
- Resize browser window below 768px
- Or open on actual mobile device
- Toggle device tools in browser

## 📞 Need Help?

### Check These First
1. **README.md** - Full documentation
2. **PROJECT_SUMMARY.md** - Technical details
3. **Browser Console** - Error messages (F12)
4. **Developer Tools** - Inspect elements and network

### Common Questions

**Q: Where are my orders saved?**
A: In your browser's LocalStorage. They persist across sessions.

**Q: Can I share my cart?**
A: Currently not available. Cart is saved locally to your device.

**Q: How do I delete my account?**
A: Clear browser cache/storage to reset all data.

**Q: Is my payment information secure?**
A: This is a demo. In production, integrate real payment gateway.

## 🎉 You're Ready!

You now know how to:
- ✅ Browse and filter menu items
- ✅ Add items to cart
- ✅ Apply promo codes
- ✅ Complete checkout
- ✅ View order history
- ✅ Manage your profile
- ✅ Access admin dashboard

**Happy ordering!** 🍕🍔🍝

---

**Need detailed information?** Check out **README.md** and **PROJECT_SUMMARY.md**
