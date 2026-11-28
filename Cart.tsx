import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { CartItem, formatPrice } from "../data/products";

type CartProps = {
  items: CartItem[];
  open: boolean;
  onClose: () => void;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
  onCheckout: () => void;
};

export default function Cart({ items, open, onClose, onIncrease, onDecrease, onRemove, onCheckout }: CartProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= 25 ? 0 : 2.5;
  const total = subtotal + delivery;

  return (
    <>
      <div className={`cart-backdrop ${open ? "visible" : ""}`} onClick={onClose} aria-hidden="true" />
      <aside className={`cart-drawer ${open ? "open" : ""}`} aria-label="Shopping cart" aria-hidden={!open}>
        <div className="cart-header"><div><span className="eyebrow">Your basket</span><h2>Shopping cart <span>({items.reduce((sum, item) => sum + item.quantity, 0)})</span></h2></div><button className="icon-button" onClick={onClose} aria-label="Close cart"><X size={21} /></button></div>
        {items.length === 0 ? (
          <div className="cart-empty"><span className="empty-bag"><ShoppingBag size={27} /></span><h3>Your basket is waiting</h3><p>Add a few fresh favorites and they’ll appear here.</p><button className="button button-dark" onClick={onClose}>Continue shopping</button></div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-image" style={{ backgroundColor: item.accent }}><img src={item.image} alt="" /></div>
                  <div className="cart-item-info"><div className="cart-item-top"><div><span>{item.category}</span><h3>{item.name}</h3></div><button className="remove-item" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}><Trash2 size={15} /></button></div><div className="cart-item-bottom"><strong>{formatPrice(item.price * item.quantity)}</strong><div className="quantity-control"><button onClick={() => onDecrease(item.id)} aria-label="Decrease quantity"><Minus size={13} /></button><span>{item.quantity}</span><button onClick={() => onIncrease(item.id)} aria-label="Increase quantity"><Plus size={13} /></button></div></div></div>
                </div>
              ))}
            </div>
            <div className="cart-summary"><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Delivery fee</span><strong>{delivery === 0 ? "Free" : formatPrice(delivery)}</strong></div><div className="total-row"><span>Total</span><strong>{formatPrice(total)}</strong></div><p className="cart-hint">{delivery === 0 ? "You’ve unlocked free delivery." : "Add $25.00 for free delivery."}</p><button className="button button-dark checkout-button" onClick={onCheckout}>Checkout <span>→</span></button></div>
          </>
        )}
      </aside>
    </>
  );
}
