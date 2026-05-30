import sabostneulo from '../assets/sabostneulo.jpg'
import applogo from '../assets/applogo.png'
import './Header.css'

export default function Header() {
  return (
    <header className="header" style={{ backgroundImage: `url(${sabostneulo})` }}>

      <img src={applogo} alt="Veggies.ge Logo" className="header-logo" />

      <div className="status-badge">🟢 Open</div>

      <h1>ბოსტნეულის მაღაზია</h1>
      <p>ღია, ხარისხიანი ხილი და ბოსტნეული</p>
    </header>
  )
}