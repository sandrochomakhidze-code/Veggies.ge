import './Contact.css'

export default function Contact() {
  return (
    <>
      <section className="contact">
        <div className="container">

          <div className="contact-info">
          </div>

          <h2>Download Our Mobile App!</h2>

          <div className="app-section">
            <img
              src="/src/assets/appdownload.png"
              alt="Download on the App Store"
              className="app-store"
            />

            <img
              src="/src/assets/iphonepng.png"
              alt="Download our mobile app"
              className="phone-img"
            />
          </div>

          <h1 className="app-title">Veggies.ge</h1>

        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2026 Veggies.ge | <a href="#contact">Contact Us</a></p>
        <p><strong>ტელეფონი:</strong> +995 595 123 456</p>
        <p><strong>მდებარეობა:</strong> თბილისი, ვაკე</p>
        <p><strong>საშინაო საათები:</strong> ორშ-კვი 08:00-20:00</p>
      </footer>
    </>
  )
}