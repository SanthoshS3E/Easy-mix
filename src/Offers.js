import { Link } from "react-router-dom";
import "./Offers.css";

const offers = [
  {
    title: "Family Breakfast Pack",
    subtitle: "Buy 5 batter packets",
    benefit: "Get 1 packet absolutely free",
    validity: "For all customers",
    details: "Applicable on any mix of dosa or idli batter.",
  },
  {
    title: "Retailer Growth Booster",
    subtitle: "Sell 500 packets in a month",
    benefit: "Earn ₹2,000 cashback instantly",
    validity: "Registered retailers only",
    details: "Cashback processed within 3 working days.",
  },
];

export default function Offers() {
  return (
    <div className="offers-page">
      <section className="offers-hero">
        <p className="eyebrow">Limited-time drops</p>
        <h1>Better batter deals for every kitchen rhythm.</h1>
        <p>
          Lock in consistent breakfast quality with curated savings on our
          signature mixes.
        </p>
        <div className="hero-cta">
          <Link to="/products" className="btn primary">
            Explore products
          </Link>
          <Link to="/contact" className="btn ghost">
            Speak to sales
          </Link>
        </div>
      </section>

      <section className="offers-grid">
        {offers.map(({ title, subtitle, benefit, validity, details }) => (
          <article key={title} className="offer-card">
            <div>
              <p className="eyebrow">{validity}</p>
              <h3>{title}</h3>
              <p className="subtitle">{subtitle}</p>
            </div>
            <p className="benefit">{benefit}</p>
            <p className="offer-details">{details}</p>
          </article>
        ))}
      </section>

      <section className="cta-banner">
        <div>
          <h2>Need custom batter ratios for your cloud kitchen?</h2>
          <p>We craft bespoke mixes for HoReCa partners across the city.</p>
        </div>
        <Link to="/contact" className="btn primary">
          Book a tasting
        </Link>
      </section>
    </div>
  );
}

