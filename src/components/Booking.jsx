import { useState, useEffect } from "react";

function Booking({ selectedCar, selectedExperience }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    car: "",
    pickupDate: "",
    returnDate: "",
  });

  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (selectedCar) {
      setFormData((previousData) => ({
        ...previousData,
        car: selectedCar,
      }));
    }
  }, [selectedCar]);

  const carRates = {
    "BMW 3 Series": 25000,
    "BMW X5": 40000,
    "BMW i4": 35000,
  };

  const rentalDays =
    formData.pickupDate && formData.returnDate
      ? Math.max(
          1,
          (new Date(formData.returnDate + "T00:00:00") -
            new Date(formData.pickupDate + "T00:00:00")) /
            (1000 * 60 * 60 * 24),
        )
      : 0;

  const driverRate = selectedExperience === "With Driver" ? 3000 : 0;

  const dailyRate = carRates[formData.car] || 0;

  const totalDailyRate = dailyRate + driverRate;

  const estimatedTotal = rentalDays * totalDailyRate;

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isSubmitting) return;

    if (!formData.car) {
      setMessage("Please select a BMW from the collection first.");
      return;
    }

    if (formData.returnDate < formData.pickupDate) {
      setMessage("Return date cannot be earlier than pickup date.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch(
        "https://bmwpremiumrentals-jj7o1811.back4.app/api/bookings",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            experience: selectedExperience,
            estimatedTotal,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Booking submission failed.");
      }

      setMessage("Your booking request has been saved successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        car: "",
        pickupDate: "",
        returnDate: "",
      });
    } catch (error) {
      setMessage(
        error.message || "Unable to submit booking. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="booking" id="booking">
      <div className="section-heading">
        <p className="subtitle">RESERVE YOUR BMW</p>
        <h2>
          Book Your <span>Experience.</span>
        </h2>
        <p>Send us your rental request using the form below.</p>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="booking-grid">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="car">Selected BMW Model</label>
            <input
              id="car"
              type="text"
              name="car"
              value={formData.car || "Please select a BMW from the collection"}
              readOnly
            />
          </div>

          <div className="form-group">
            <label htmlFor="experience">Rental Experience</label>
            <input
              id="experience"
              type="text"
              value={selectedExperience}
              readOnly
            />
          </div>

          <div className="form-group">
            <label htmlFor="pickupDate">Pickup Date</label>
            <input
              id="pickupDate"
              type="date"
              name="pickupDate"
              value={formData.pickupDate}
              onChange={handleChange}
              min={new Date().toISOString().split("T")[0]}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="returnDate">Return Date</label>
            <input
              id="returnDate"
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
              min={
                formData.pickupDate || new Date().toISOString().split("T")[0]
              }
              required
            />
          </div>
        </div>

        {rentalDays > 0 && dailyRate > 0 && (
          <div className="booking-price">
            <h3>Rental Price Breakdown</h3>

            <p>
              Selected BMW: <strong>{formData.car}</strong>
            </p>

            <p>
              Rental Experience: <strong>{selectedExperience}</strong>
            </p>

            <p>
              Rental Duration: <strong>{rentalDays} day(s)</strong>
            </p>

            <p>
              BMW Daily Rate: <strong>PKR {dailyRate.toLocaleString()}</strong>
            </p>

            {driverRate > 0 && (
              <p>
                Driver Charge:{" "}
                <strong>PKR {driverRate.toLocaleString()} / day</strong>
              </p>
            )}

            <p>
              Total Daily Rate:{" "}
              <strong>PKR {totalDailyRate.toLocaleString()}</strong>
            </p>

            <h3>Estimated Total: PKR {estimatedTotal.toLocaleString()}</h3>
          </div>
        )}

        <button
          type="submit"
          className="booking-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Booking Request →"}
        </button>

        {message && (
          <p className="booking-message" role="status">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}

export default Booking;
