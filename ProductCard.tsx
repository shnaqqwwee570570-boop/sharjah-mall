import { Plus } from "lucide-react";
import { formatPrice, Product } from "../data/products";

type ProductCardProps = { product: Product; onAdd: (product: Product) => void };

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-wrap" style={{ backgroundColor: product.accent }}>
        {product.popular && <span className="product-badge">Popular</span>}
        <img src={product.image} alt={product.name} loading="lazy" />
        <button className="quick-add" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to cart`}><Plus size={18} /></button>
      </div>
      <div className="product-card-body">
        <div className="product-meta"><span>{product.category}</span><span>{product.unit}</span></div>
        <h3>{product.name}</h3>
        <div className="product-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <button className="text-add" onClick={() => onAdd(product)}>Add to cart <Plus size={14} /></button>
        </div>
      </div>
    </article>
  );
}
