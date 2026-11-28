import { SearchX } from "lucide-react";
import { Product } from "../data/products";
import ProductCard from "./ProductCard";

type ProductListProps = {
  products: Product[];
  selectedCategory: string;
  searchQuery: string;
  onAdd: (product: Product) => void;
};

export default function ProductList({ products, selectedCategory, searchQuery, onAdd }: ProductListProps) {
  return (
    <section className="products-section section-pad" id="products">
      <div className="container">
        <div className="section-heading products-heading">
          <div>
            <div className="eyebrow">The daily edit</div>
            <h2>Good things, <em>gathered</em></h2>
          </div>
          <div className="results-note">
            <span className="results-line" />
            <span>{products.length} products{selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}{searchQuery ? ` matching “${searchQuery}”` : ""}</span>
          </div>
        </div>
        {products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
          </div>
        ) : (
          <div className="empty-products"><SearchX size={31} /><h3>No products found</h3><p>Try a different search or browse all categories.</p></div>
        )}
      </div>
    </section>
  );
}
