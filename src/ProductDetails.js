import { Link, useParams } from "react-router-dom";

import "./ProductDetails.css";
import idlyImg from "./assets/Idly.png";
import dosaImg from "./assets/Dosa.png";

const productData = {
  dosa: {
    name: "Dosa Batter",
    price: "₹70 / kg",
    desc:
      "Fermented in small insulated batches to lock in a gentle tang and crisp edges.",
    nutrition: ["Urad 30%", "Idly rice 65%", "Fenugreek 5%"],
    tips: [
      "Grease the tawa lightly for first dosa",
      "Store refrigerated and use within 48 hours",
    ],
    image: dosaImg,
  },
  idli: {
    name: "Idli Batter",
    price: "₹70 / kg",
    desc: "Slow-fermented for 16 hours for fluffy, pillow-soft idlis every time.",
    nutrition: ["Urad 35%", "Idly rice 60%", "Fenugreek 5%"],
    tips: ["Avoid over-mixing before steaming", "Steam for 12 minutes max"],
    image: idlyImg,
  },
};

export default function ProductDetails() {
  const { id } = useParams();
  const product = productData[id];

  if (!product) {
    return (
      <div className="details-container">
        <p>We could not find that batter variant.</p>
        <Link to="/products" className="btn primary">
          Back to all products
        </Link>
      </div>
    );
  }

  return (
    <div className="details-container">
      <div className="details-card">
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="details-content">
          <p className="eyebrow">EaseMix Signature</p>
          <h1>{product.name}</h1>
          <p className="lead">{product.desc}</p>
          <span className="price-pill">{product.price}</span>

          <div className="details-grid">
            <div>
              <h3>What’s inside</h3>
              <ul>
                {product.nutrition.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Serving tips</h3>
              <ul>
                {product.tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="details-actions">
            <Link to="/contact" className="btn primary">
              Bulk / subscription
            </Link>
            <Link to="/offers" className="btn ghost">
              Check offers
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
