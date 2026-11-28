export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  accent: string;
  popular?: boolean;
};

export const categories = [
  { name: "All", label: "All products", icon: "✦", color: "mint" },
  { name: "Fruits", label: "Fruits", icon: "◌", color: "peach" },
  { name: "Vegetables", label: "Vegetables", icon: "❋", color: "sage" },
  { name: "Dairy", label: "Dairy", icon: "◒", color: "cream" },
  { name: "Bakery", label: "Bakery", icon: "✣", color: "gold" },
  { name: "Drinks", label: "Drinks", icon: "◉", color: "sky" },
  { name: "Snacks", label: "Snacks", icon: "✤", color: "rose" },
  { name: "Meat", label: "Meat", icon: "◇", color: "plum" },
  { name: "Groceries", label: "Groceries", icon: "▦", color: "sand" },
];

export const products: Product[] = [
  { id: 1, name: "Honeycrisp Apple", category: "Fruits", price: 2.4, unit: "1 kg", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=900&q=85", accent: "#eff7e7", popular: true },
  { id: 2, name: "Cavendish Banana", category: "Fruits", price: 1.6, unit: "1 kg", image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=85", accent: "#fff6d8", popular: true },
  { id: 3, name: "Navel Orange", category: "Fruits", price: 2.1, unit: "1 kg", image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=900&q=85", accent: "#fff0dc" },
  { id: 4, name: "Vine Tomato", category: "Vegetables", price: 1.9, unit: "1 kg", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=85", accent: "#fce8e2", popular: true },
  { id: 5, name: "Golden Potato", category: "Vegetables", price: 1.35, unit: "1 kg", image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=85", accent: "#faf1dc" },
  { id: 6, name: "Fresh Whole Milk", category: "Dairy", price: 2.75, unit: "1 L", image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=900&q=85", accent: "#edf5f4", popular: true },
  { id: 7, name: "Creamy Cheddar", category: "Dairy", price: 3.9, unit: "250 g", image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=900&q=85", accent: "#fff5d5" },
  { id: 8, name: "Sourdough Loaf", category: "Bakery", price: 2.25, unit: "500 g", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85", accent: "#f8eddc", popular: true },
  { id: 9, name: "Sparkling Water", category: "Drinks", price: 1.25, unit: "6 × 500 ml", image: "https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=900&q=85", accent: "#e6f3f7" },
  { id: 10, name: "Mango Juice", category: "Drinks", price: 2.8, unit: "1 L", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=85", accent: "#fff0c8" },
  { id: 11, name: "Sea Salt Crisps", category: "Snacks", price: 1.7, unit: "150 g", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=85", accent: "#f8e9eb" },
  { id: 12, name: "Tender Chicken", category: "Meat", price: 5.5, unit: "1 kg", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=900&q=85", accent: "#f8e9e6" },
  { id: 13, name: "Basmati Rice", category: "Groceries", price: 4.75, unit: "2 kg", image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=900&q=85", accent: "#f5f1e7" },
  { id: 14, name: "Cane Sugar", category: "Groceries", price: 2.3, unit: "1 kg", image: "https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&w=900&q=85", accent: "#f4eee6" },
  { id: 15, name: "Pure Cooking Oil", category: "Groceries", price: 4.2, unit: "1 L", image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=900&q=85", accent: "#fff3d3" },
];

export const formatPrice = (price: number) => `$${price.toFixed(2)}`;

export const getProductCount = (category: string) =>
  category === "All" ? products.length : products.filter((product) => product.category === category).length;

export type CartItem = Product & { quantity: number };
