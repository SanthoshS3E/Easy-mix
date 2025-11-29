import { Link } from "react-router-dom";
import "./Home.css";
import heroPlate from "./assets/Dosa.png";

export default function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-kicker">Freshly stone-ground every dawn</p>
          <h1>Fresh. Pure. Homemade-Style Batter.</h1>
          <p className="hero-subtitle">
            Small-batch dosa & idli batter curated for health-conscious homes across
            the city.
          </p>

          <div className="btn-group">
            <Link to="/products" className="btn primary">
              View Products
            </Link>
            <Link to="/offers" className="btn ghost">
              See Offers
            </Link>
          </div>

          <div className="hero-stats">
            <article>
              <h3>12h</h3>
              <p>Slow natural fermentation</p>
            </article>
            <article>
              <h3>600+</h3>
              <p>Happy breakfast tables</p>
            </article>
            <article>
              <h3>0%</h3>
              <p>Preservatives or soda</p>
            </article>
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroPlate} alt="EaseMix dosa platter" loading="lazy" />
          <div className="hero-badge">
            <strong>Since 2018</strong>
            <span>Trusted by home chefs</span>
          </div>
        </div>
      </section>

      <section className="featured-products">
        <div className="section-heading">
          <p className="eyebrow">Chef-approved mixes</p>
          <h2>Weekend special or weekday rush, we have you covered.</h2>
        </div>
        <div className="featured-grid">
          <article className="featured-card">
            <div>
              <h3>Idly Batter</h3>
              <p>Whipped to airy perfection for fluffy, melt-in-mouth idlis.</p>
            </div>
            <span>Soaks 16h · ₹70 / kg</span>
          </article>
          <article className="featured-card accent">
            <div>
              <h3>Dosa Batter</h3>
              <p>Balanced urad & rice ratio for crispy golden dosas in 2 minutes.</p>
            </div>
            <span>Stone ground · ₹70 / kg</span>
          </article>
        </div>
      </section>

      <section className="story-block">
        <h2>Our Story</h2>
        <p>
          EaseMix began with a simple vision: every Bangalore family deserves batter
          that feels like it was ground in their own kitchen. That dream fuels our
          mission today—soaking before sunrise, grinding with RO water, and
          guarding fermentation temperatures like treasured family secrets. Every
          packet carries both the promise we started with and the care we deliver
          now.
        </p>
      </section>
    </div>
  );
}
