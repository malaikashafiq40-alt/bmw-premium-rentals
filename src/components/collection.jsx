import { useState } from "react";

import bmw3Series from "../assets/bmw-3-series.webp";
import bmwX5 from "../assets/bmw-x5.webp";
import bmwI4 from "../assets/bmw-i4.webp";

function Collection({ setSelectedCar }) {
  const [searchTerm, setSearchTerm] = useState("");

  const cars = [
    {
      id: 1,
      name: "BMW 3 Series",
      category: "SPORT SEDAN",
      description: "Sporty elegance and dynamic performance.",
      transmission: "Automatic",
      seats: "5 Seats",
      fuel: "Petrol",
      price: "25,000",
      image: bmw3Series,
      imageClass: "car-three",
    },
    {
      id: 2,
      name: "BMW X5",
      category: "LUXURY SUV",
      description: "Power, comfort and versatility combined.",
      transmission: "Automatic",
      seats: "5 Seats",
      fuel: "Petrol",
      price: "40,000",
      image: bmwX5,
      imageClass: "car-x5",
    },
    {
      id: 3,
      name: "BMW i4",
      category: "ELECTRIC LUXURY",
      description: "Experience the future of electric driving.",
      transmission: "Automatic",
      seats: "5 Seats",
      fuel: "Electric",
      price: "35,000",
      image: bmwI4,
      imageClass: "car-i4",
    },
  ];

  const filteredCars = cars.filter((car) =>
    car.name.toLowerCase().includes(searchTerm.toLowerCase().trim()),
  );

  return (
    <section className="collection" id="collection">
      <div className="section-heading">
        <p className="subtitle">OUR COLLECTION</p>

        <h2>
          Choose Your <span>BMW.</span>
        </h2>

        <p>Find the perfect vehicle for your next journey.</p>

        <div className="car-search">
          <input
            type="text"
            placeholder="Search BMW models..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <span>⌕</span>
        </div>
      </div>

      <div className="car-grid">
        {filteredCars.length > 0 ? (
          filteredCars.map((car) => (
            <article className="car-card" key={car.id}>
              <div className={`car-image ${car.imageClass}`}>
                <img src={car.image} alt={car.name} />
              </div>

              <div className="car-info">
                <p className="car-category">{car.category}</p>

                <h3>{car.name}</h3>

                <p>{car.description}</p>

                <div className="car-specs">
                  <span>{car.transmission}</span>
                  <span>{car.seats}</span>
                  <span>{car.fuel}</span>
                </div>

                <div className="car-price">
                  <h4>
                    PKR {car.price} <span>/ day</span>
                  </h4>
                </div>

                <a
                  href="#rental-options"
                  onClick={() => setSelectedCar(car.name)}
                >
                  Book This BMW →
                </a>
              </div>
            </article>
          ))
        ) : (
          <p className="no-results">No BMW models found. Try another search.</p>
        )}
      </div>
    </section>
  );
}

export default Collection;
