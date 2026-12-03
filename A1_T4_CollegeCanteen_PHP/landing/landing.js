// Initialize app with sample data
function initializeApp() {
    // Check if data already exists
    if (!localStorage.getItem('initialized')) {
        // Sample admin user
        const sampleUsers = [
            {
                id: 'admin_001',
                name: 'Main Canteen',
                restaurantName: 'College Canteen Hub',
                email: 'admin@canteen.com',
                password: 'admin123',
                phone: '9876543210',
                role: 'admin',
                description: 'Main college canteen',
                createdAt: new Date().toISOString()
            },
            {
                id: 'student_001',
                name: 'Rahul Sharma',
                email: 'rahul@student.com',
                password: 'student123',
                phone: '9123456789',
                address: 'Hostel A, Room 205',
                role: 'student',
                createdAt: new Date().toISOString()
            }
        ];
        
        
        const sampleMenu = [
            { id: 1, name: 'Chicken Biryani', price: 120, category: 'Main Course', description: 'Aromatic basmati rice with tender chicken', ingredients: 'Rice, Chicken, Spices', available: true, preparationTime: '20 mins' },
            { id: 2, name: 'Veg Thali', price: 100, category: 'Main Course', description: 'Complete meal with dal, sabzi, roti, rice', ingredients: 'Dal, Vegetables, Roti, Rice', available: true, preparationTime: '15 mins' },
            { id: 3, name: 'Paneer Butter Masala', price: 140, category: 'Main Course', description: 'Rich creamy paneer curry', ingredients: 'Paneer, Tomato, Butter, Cream', available: true, preparationTime: '18 mins' },
            { id: 4, name: 'Masala Dosa', price: 80, category: 'Main Course', description: 'Crispy dosa with potato filling', ingredients: 'Rice, Potato, Spices', available: true, preparationTime: '15 mins' },
            { id: 5, name: 'Hakka Noodles', price: 90, category: 'Main Course', description: 'Stir-fried noodles with vegetables', ingredients: 'Noodles, Vegetables, Sauces', available: true, preparationTime: '12 mins' },
            { id: 6, name: 'Samosa', price: 20, category: 'Snacks', description: 'Crispy fried pastry with potato', ingredients: 'Potato, Flour, Spices', available: true, preparationTime: '5 mins' },
            { id: 7, name: 'Vada Pav', price: 25, category: 'Snacks', description: 'Mumbai street food', ingredients: 'Potato, Bread, Chutney', available: true, preparationTime: '5 mins' },
            { id: 8, name: 'Sandwich', price: 40, category: 'Snacks', description: 'Grilled veg sandwich', ingredients: 'Bread, Vegetables, Cheese', available: true, preparationTime: '8 mins' },
            { id: 9, name: 'Pakora', price: 30, category: 'Snacks', description: 'Deep fried fritters', ingredients: 'Gram Flour, Vegetables', available: true, preparationTime: '10 mins' },
            { id: 10, name: 'Spring Roll', price: 50, category: 'Snacks', description: 'Crispy vegetable rolls', ingredients: 'Vegetables, Wrapper', available: true, preparationTime: '10 mins' },
            { id: 11, name: 'Masala Chai', price: 15, category: 'Beverages', description: 'Traditional spiced tea', ingredients: 'Tea, Milk, Spices', available: true, preparationTime: '5 mins' },
            { id: 12, name: 'Cold Coffee', price: 50, category: 'Beverages', description: 'Chilled coffee with ice cream', ingredients: 'Coffee, Milk, Ice Cream', available: true, preparationTime: '5 mins' },
            { id: 13, name: 'Mango Shake', price: 60, category: 'Beverages', description: 'Thick mango milkshake', ingredients: 'Mango, Milk, Sugar', available: true, preparationTime: '5 mins' },
            { id: 14, name: 'Fresh Lime Soda', price: 25, category: 'Beverages', description: 'Refreshing lemon soda', ingredients: 'Lemon, Soda, Sugar', available: true, preparationTime: '3 mins' },
            { id: 15, name: 'Buttermilk', price: 20, category: 'Beverages', description: 'Spiced yogurt drink', ingredients: 'Yogurt, Spices', available: true, preparationTime: '3 mins' },
            { id: 16, name: 'Gulab Jamun', price: 40, category: 'Desserts', description: 'Sweet milk dumplings', ingredients: 'Milk Powder, Sugar', available: true, preparationTime: '5 mins' },
            { id: 17, name: 'Ice Cream', price: 35, category: 'Desserts', description: 'Assorted flavors', ingredients: 'Milk, Cream, Sugar', available: true, preparationTime: '2 mins' },
            { id: 18, name: 'Ras Malai', price: 50, category: 'Desserts', description: 'Cottage cheese in sweet milk', ingredients: 'Cheese, Milk, Sugar', available: true, preparationTime: '5 mins' },
            { id: 19, name: 'Combo Meal 1', price: 150, category: 'Combo Meals', description: 'Biryani + Raita + Dessert', ingredients: 'As per items', available: true, preparationTime: '20 mins' },
            { id: 20, name: 'Combo Meal 2', price: 130, category: 'Combo Meals', description: 'Dal + Roti + Rice + Sabzi', ingredients: 'As per items', available: true, preparationTime: '15 mins' }
        ];
        
        localStorage.setItem('users', JSON.stringify(sampleUsers));
        localStorage.setItem('menuItems', JSON.stringify(sampleMenu));
        localStorage.setItem('orders', JSON.stringify([]));
        localStorage.setItem('initialized', 'true');
    }
}

// Run initialization
initializeApp();

// Check authentication
function checkAuth() {
    const currentUser = localStorage.getItem('currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = '../landing/index.html';
}
