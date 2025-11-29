import { Link } from "react-router-dom";
import "./Products.css";
import idlyImg from "./assets/Idly.png";
import dosaImg from "./assets/Dosa.png";

const products = [
  {
    id: "idli",
    name: "Cloud Idli Batter",
    price: "₹70 / kg",
    description: "Airy grind with heirloom urad for cotton-soft idlis.",
    highlights: ["16h soaked", "Zero soda", "Ready in 10 mins"],
    image: idlyImg,
  },
  {
    id: "dosa",
    name: "Craft Dosa Batter",
    price: "₹70 / kg",
    description: "Perfect golden lace dosas with a nutty aftertaste.",
    highlights: ["Stone-ground", "Balanced ratio", "Fermented 12h"],
    image: dosaImg,
  },
];

export default function Products() {
  return (
    <div className="products-page">
      <section className="products-hero">
        <p className="eyebrow">Batch-made at 4am daily</p>
        <h1>Choose your batter ritual.</h1>
        <p>
          Clean labels, zero preservatives and a flavour profile inspired by
          traditional stone grinders.
        </p>
      </section>

      <section className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-media">
              <img src={product.image} alt={product.name} loading="lazy" />
              <span className="price-chip">{product.price}</span>
            </div>
            <div className="product-content">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <ul>
                {product.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="product-actions">
              <Link to={`/product/${product.id}`} className="btn primary">
                View details
              </Link>
              <Link to="/contact" className="btn ghost">
                Talk to us
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
