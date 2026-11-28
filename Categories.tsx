import { categories, getProductCount } from "../data/products";

type CategoriesProps = { selected: string; onSelect: (category: string) => void };

export default function Categories({ selected, onSelect }: CategoriesProps) {
  return (
    <section className="categories-section section-pad" id="categories">
      <div className="container">
        <div className="section-heading compact-heading">
          <div>
            <div className="eyebrow">Browse the market</div>
            <h2>Shop by <em>category</em></h2>
          </div>
          <p>Curated essentials and little luxuries, thoughtfully selected for your everyday.</p>
        </div>
        <div className="category-scroller" role="tablist" aria-label="Product categories">
          {categories.map((category) => {
            const active = selected === category.name;
            return (
              <button
                key={category.name}
                className={`category-pill ${active ? "active" : ""}`}
                onClick={() => onSelect(category.name)}
                role="tab"
                aria-selected={active}
              >
                <span className={`category-icon ${category.color}`}>{category.icon}</span>
                <span className="category-name">{category.label}</span>
                <span className="category-count">{getProductCount(category.name)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
