export default function HeroContent() {
  return (
    <div className="hero-content-card">
      <p className="eyebrow">FRESH HARVEST</p>
      <h1 id="hero-title">Pure Nature. Traditional Goodness.</h1>
      <p className="hero-subtitle">
        Wood-pressed below 40°C to preserve natural aroma and nutrition.
      </p>

      <div className="hero-actions">
        <a className="btn-primary" href="#products">
          Explore Our Products
        </a>
        <a className="btn-secondary" href="#story">
          Discover Our Story
        </a>
      </div>

      <ul className="hero-trust" aria-label="Brand promises">
        <li>
          <strong>25+</strong> Local Organic Farms
        </li>
        <li>
          <strong>100%</strong> Unrefined &amp; Wood-Pressed
        </li>
        <li>
          <strong>Weekly</strong> Fresh Small-Batch Packing
        </li>
      </ul>
    </div>
  );
}
