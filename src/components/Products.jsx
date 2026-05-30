import './Products.css'

export default function Products() {
  const products = [
    {
      name: 'პომიდორი',
      image: 'tomato.png',
      description: 'ახალი და გემრიელი პომიდორი.',
      price: '5-9 ₾',
      kg: '1 კგ'
    },
    {
      name: 'ბულგარული',
      image: 'pepper.png',
      description: 'ფერადი და ხრაშუნა ბულგარული წიწაკა.',
      price: '7-12 ₾',
      kg: '1 კგ'
    },
    {
      name: 'სალათი',
      image: 'lettuce.png',
      description: 'სუფთა და ახალი სალათის ფოთლები.',
      price: '3-6 ₾',
      kg: '1 თავი'
    },
    {
      name: 'სტაფილო',
      image: 'carrot.png',
      description: 'ტკბილი და ნოყიერი სტაფილო.',
      price: '2-4 ₾',
      kg: '1 კგ'
    },
    {
      name: 'კიტრი',
      image: 'cucumber.png',
      description: 'ცივი და ხრაშუნა კიტრი.',
      price: '3-7 ₾',
      kg: '1 კგ'
    },
    {
      name: 'ბროკოლი',
      image: 'Broccoli.png',
      description: 'ჯანსაღი და ვიტამინებით სავსე ბროკოლი.',
      price: '8-15 ₾',
      kg: '1 კგ'
    }
  ]

  return (
    <section className="products">
      <div className="container">
        <h2>ჩვენი პროდუქცია</h2>

        <div className="products-grid">
          {products.map((product, index) => {
            const imageUrl = new URL(
              `/src/assets/${product.image}`,
              import.meta.url
            ).href

            return (
              <div key={index} className="product">
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="product-image"
                />

                <h3>{product.name}</h3>

                <p className="product-description">
                  {product.description}
                </p>

                <p className="product-price">
                  ფასი: {product.price}
                </p>

                <p className="product-kg">
                  რაოდენობა: {product.kg}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}