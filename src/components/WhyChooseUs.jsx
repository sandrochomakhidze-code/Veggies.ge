import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faShieldAlt, faHeart, faHeadset, faEarth } from '@fortawesome/free-solid-svg-icons'
import './WhyChooseUs.css'

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: faShieldAlt,
      title: 'შედეგები და ხარისხი',
      description: 'ყოველი პროდუქტი მკაცრი ტესტირების გავლის შემდეგ ხდება. ჩვენ არ გავუმხელ დაბალი ხარისხის რამ.'
    },
    {
      icon: faHeart,
      title: 'ოჯახური მიდგომა',
      description: 'უბრალო ოჯახი, რომელიც აღზრდილი ყოფილა ბოსტნეულის გარემოში. ჩვენ ვიცი რა არის კარგი.'
    },
    {
      icon: faHeadset,
      title: '24/7 მხარდამჭერი',
      description: 'კითხვა? პრობლემა? ჩვენ აქ ვართ. სიტყვით, ფონით, ელფოსტით - გამოძიება ოთხი მეთოდი.'
    },
    {
      icon: faEarth,
      title: 'გარემოს პირველი',
      description: 'ბიოდეგრადირებადი პაკეტები, ადგილობრივი ფერმები, გარემო მეგობრული მიტანა. ვიცი რა.'
    }
  ]

  return (
    <section className="why-choose">
      <div className="container">
        <h2>რატომ ჩვენ?</h2>
        <div className="reasons">
          {reasons.map((reason, index) => (
            <div key={index} className="reason">
              <div className="reason-icon">
                <FontAwesomeIcon icon={reason.icon} />
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
