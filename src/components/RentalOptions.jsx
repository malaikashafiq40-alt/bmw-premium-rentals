function RentalOptions({ selectedExperience, setSelectedExperience }) {
  function handleExperienceSelect(experience) {
    setSelectedExperience(experience);

    setTimeout(() => {
      document.getElementById("booking")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  }
  return (
    <section className="rental-options" id="rental-options">
      <div className="section-heading">
        <p className="subtitle">YOUR JOURNEY, YOUR WAY</p>
        <h2>
          Choose Your <span>Experience</span>
        </h2>
        <p>
          Enjoy the freedom of driving yourself or relax with our professional
          chauffeur service.
        </p>
      </div>

      <div className="option-grid">
        <div
          className={`option-card ${selectedExperience === "Self-Drive" ? "selected" : ""}`}
          onClick={() => handleExperienceSelect("Self-Drive")}
        >
          <div className="option-number">01</div>
          <h3>Self-Drive</h3>
          <p>
            Take the wheel and experience the thrill of driving your favorite
            BMW.
          </p>
        </div>

        <div
          className={`option-card ${selectedExperience === "With Driver" ? "selected" : ""}`}
          onClick={() => handleExperienceSelect("With Driver")}
        >
          <div className="option-number">02</div>
          <h3>With Driver</h3>
          <p>
            Sit back and enjoy a comfortable journey with a professional driver.
          </p>
        </div>
      </div>
    </section>
  );
}

export default RentalOptions;
