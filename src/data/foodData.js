export const categories = [
  { id: "all", name: "All", icon: "🍽️" },
  { id: "biryani", name: "Biryani", icon: "🍛" },
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "burger", name: "Burgers", icon: "🍔" },
  { id: "south-indian", name: "South Indian", icon: "🥞" },
  { id: "dessert", name: "Desserts", icon: "🍰" },
  { id: "beverage", name: "Beverages", icon: "🥤" }
];

export const restaurants = [
  {
    id: 1,
    name: "Spice Garden",
    cuisine: "South Indian • Biryani",
    rating: 4.8,
    time: "25-30 min",
    delivery: "Free delivery",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Urban Crust",
    cuisine: "Pizza • Italian",
    rating: 4.6,
    time: "30-35 min",
    delivery: "₹20 delivery",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Burger Hub",
    cuisine: "Burgers • Fast Food",
    rating: 4.7,
    time: "20-25 min",
    delivery: "Free delivery",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80"
  }
];

export const foods = [
  { id: 101, name: "Chicken Biryani", category: "biryani", restaurant: "Spice Garden", price: 220, rating: 4.9, description: "Aromatic basmati rice with tender chicken and traditional spices.", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80", popular: true },
  { id: 102, name: "Veg Biryani", category: "biryani", restaurant: "Spice Garden", price: 180, rating: 4.6, description: "Fragrant rice layered with fresh vegetables and aromatic masala.", image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=700&q=80", popular: false },
  { id: 103, name: "Margherita Pizza", category: "pizza", restaurant: "Urban Crust", price: 249, rating: 4.7, description: "Classic tomato, mozzarella and basil on a crispy crust.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80", popular: true },
  { id: 104, name: "Farmhouse Pizza", category: "pizza", restaurant: "Urban Crust", price: 329, rating: 4.8, description: "Loaded with onion, capsicum, tomato, corn and cheese.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80", popular: true },
  { id: 105, name: "Classic Chicken Burger", category: "burger", restaurant: "Burger Hub", price: 199, rating: 4.7, description: "Crispy chicken patty, lettuce, tomato and signature sauce.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80", popular: true },
  { id: 106, name: "Cheese Burger", category: "burger", restaurant: "Burger Hub", price: 179, rating: 4.5, description: "Juicy patty with melted cheese and fresh vegetables.", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80", popular: false },
  { id: 107, name: "Masala Dosa", category: "south-indian", restaurant: "Spice Garden", price: 110, rating: 4.8, description: "Crispy dosa filled with spiced potato masala, served with chutney.", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80", popular: true },
  { id: 108, name: "Idli Sambar", category: "south-indian", restaurant: "Spice Garden", price: 90, rating: 4.6, description: "Soft steamed idlis with hot sambar and coconut chutney.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80", popular: false },
  { id: 109, name: "Chocolate Cake", category: "dessert", restaurant: "Sweet Treats", price: 149, rating: 4.8, description: "Rich chocolate sponge layered with smooth chocolate cream.", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80", popular: true },
  { id: 110, name: "Cold Coffee", category: "beverage", restaurant: "Sweet Treats", price: 119, rating: 4.5, description: "Chilled creamy coffee topped with a light foam.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80", popular: false }
];