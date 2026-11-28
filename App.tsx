import { useMemo, useState } from "react";
import { Toaster, toast } from "sonner";
import { CartItem, Product, products } from "./data/products";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Categories from "./components/Categories";
import ProductList from "./components/ProductList";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cart from "./components/Cart";

export default function App() {
  const [category, setCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;
      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        `${product.name} ${product.category}`.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, searchQuery]);

  function addToCart(product: Product) {
    setCartItems((items) => {
      const existingItem = items.find((item) => item.id === product.id);

      if (existingItem) {
        return items.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...items, { ...product, quantity: 1 }];
    });

    toast.success(`${product.name} added to your basket`);
  }

  function increaseQuantity(id: number) {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }

  function decreaseQuantity(id: number) {
    setCartItems((items) =>
      items.flatMap((item) => {
        if (item.id !== id) return [item];
        if (item.quantity > 1) {
          return [{ ...item, quantity: item.quantity - 1 }];
        }
        return [];
      }),
    );
  }

  function removeFromCart(id: number) {
    setCartItems((items) => items.filter((item) => item.id !== id));
  }

  function checkout() {
    setCartItems([]);
    setCartOpen(false);
    toast.success("Your order has been placed. Thank you!");
  }

  function scrollToProducts() {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <>
      <Toaster position="bottom-right" />
      <Header
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main>
        <Hero onShopNow={scrollToProducts} />
        <Features />
        <Categories
          selected={category}
          onSelect={(newCategory) => {
            setCategory(newCategory);
            scrollToProducts();
          }}
        />
        <ProductList
          products={visibleProducts}
          selectedCategory={category}
          searchQuery={searchQuery}
          onAdd={addToCart}
        />
        <About />
        <Contact />
      </main>

      <Footer />

      <Cart
        items={cartItems}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onIncrease={increaseQuantity}
        onDecrease={decreaseQuantity}
        onRemove={removeFromCart}
        onCheckout={checkout}
      />
    </>
  );
}
