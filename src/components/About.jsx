import './About.css'

export default function About() {
  return (
    <section className="about">
      <div className="container">
        <h2>რატომ ჩვენი?</h2>
        <div className="about-content">
          <p>25 წელი ოჯახური ბიზნესი, რომელიც აკრეფს მხოლოდ ხარი პროდუქტებს. ყოველი დილა თბილისში შეკრებული ფერმებიდან.</p>
          <div className="features">
            <div className="feature-item">
              <h3>ღი პროდუქცია</h3>
              <p>ყოველდღე ახალი ხილი და ბოსტნეული</p>
            </div>
            <div className="feature-item">
              <h3>სწრაფი მიტანა</h3>
              <p>დღეს შეკვეთი, ხვალ მიტანა</p>
            </div>
            <div className="feature-item">
              <h3>სამართლო ფასები</h3>
              <p>ბაზარზე დაბლა, ხარისხით მეტი</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
