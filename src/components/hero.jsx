import bmwCar from "../assets/bmw-hero.png";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="subtitle">THE ART OF LUXURY DRIVING</p>

        <h1>
          Experience
          <br />
          <span>Luxury.</span> Feel
          <br />
          The Power.
        </h1>

        <p className="hero-description">
          Discover an exclusive collection of BMW vehicles. Enjoy premium
          comfort, outstanding performance, and unforgettable journeys.
        </p>

        <div className="hero-buttons">
          <a href="#collection" className="primary-button">
            Explore Collection
          </a>

          <a href="#about" className="secondary-button">
            Discover More
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src={bmwCar} alt="BMW luxury car" />
      </div>
    </section>
  );
}

export default Hero;
