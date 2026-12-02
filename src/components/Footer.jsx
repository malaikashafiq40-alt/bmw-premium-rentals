function Footer() {
  const whatsappNumber = "923485428713";

  const whatsappMessage = encodeURIComponent(
    "Hello! I am interested in renting a BMW. Please share the available cars and rental details.",
  );

  return (
    <footer id="contact">
      <div className="footer-content">
        <div>
          <h2>
            BMW <span>Premium Rentals</span>
          </h2>

          <p>
            Experience luxury, comfort, and performance with our exclusive BMW
            rental collection.
          </p>

          <a
            className="footer-whatsapp"
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact Us on WhatsApp →
          </a>
        </div>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#collection">Our Cars</a>
          <a href="#about">About</a>
          <a href="#rental-options">Rental Options</a>
        </div>
      </div>

      <div className="copyright">
        <p>© 2026 BMW Premium Rentals. All rights reserved.</p>
        <p>Independent rental platform. Not affiliated with BMW AG.</p>
      </div>
    </footer>
  );
}

export default Footer;
