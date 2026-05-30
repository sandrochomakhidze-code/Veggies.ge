import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>საბოსტნეულო მაღაზია</h4>
            <p>რადიოს ხილი და ბოსტნეული თბილისში 25 წელი</p>
          </div>
          <div className="footer-section">
            <h4>სწრაფი ლინკები</h4>
            <ul>
              <li><a href="#products">პროდუქცია</a></li>
              <li><a href="#about">ჩვენი შესახებ</a></li>
              <li><a href="#contact">დაკავშირება</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>მიჰყვი ჩვენ</h4>
            <p>Facebook • Instagram • Telegram</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} საბოსტნეულო მაღაზია. ყველა უფლება დაცული.</p>
        </div>
      </div>
    </footer>
  )
}
