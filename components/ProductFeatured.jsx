import { Star } from 'lucide-react'

const featuredProducts = [
  {
    img: '/assets/images/products/shampoo.jpg',
    alt: 'shampoo, conditioner & facewash packs',
    title: 'shampoo, conditioner & facewash packs',
    desc: 'Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor dolor sit amet consectetur Lorem ipsum dolor',
    price: '$150.00',
    oldPrice: '$200.00',
    stars: 3,
    sold: 20,
    available: 40,
  },
  {
    img: '/assets/images/products/jewellery-1.jpg',
    alt: 'Rose Gold diamonds Earring',
    title: 'Rose Gold diamonds Earring',
    desc: 'Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor dolor sit amet consectetur Lorem ipsum dolor',
    price: '$1990.00',
    oldPrice: '$2000.00',
    stars: 3,
    sold: 15,
    available: 40,
  },
]

function StarRating({ count }) {
  return (
    <div className="showcase-rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={16} className={i <= count ? 'fill-current' : ''} />
      ))}
    </div>
  )
}

function FeaturedShowcase({ product }) {
  return (
    <div className="showcase-container">
      <div className="showcase">
        <div className="showcase-banner">
          <img src={product.img} alt={product.alt} className="showcase-img" />
        </div>

        <div className="showcase-content">
          <StarRating count={product.stars} />

          <a href="#">
            <h3 className="showcase-title">{product.title}</h3>
          </a>

          <p className="showcase-desc">{product.desc}</p>

          <div className="price-box">
            <p className="price">{product.price}</p>
            <del>{product.oldPrice}</del>
          </div>

          <button className="add-cart-btn">add to cart</button>

          <div className="showcase-status">
            <div className="wrapper">
              <p>already sold: <b>{product.sold}</b></p>
              <p>available: <b>{product.available}</b></p>
            </div>
            <div className="showcase-status-bar"></div>
          </div>

          <div className="countdown-box">
            <p className="countdown-desc">Hurry Up! Offer ends in:</p>
            <div className="countdown">
              <div className="countdown-content">
                <p className="display-number">360</p>
                <p className="display-text">Days</p>
              </div>
              <div className="countdown-content">
                <p className="display-number">24</p>
                <p className="display-text">Hours</p>
              </div>
              <div className="countdown-content">
                <p className="display-number">59</p>
                <p className="display-text">Min</p>
              </div>
              <div className="countdown-content">
                <p className="display-number">00</p>
                <p className="display-text">Sec</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductFeatured() {
  return (
    <div className="product-featured">
      <h2 className="title">Deal of the day</h2>
      <div className="showcase-wrapper has-scrollbar">
        {featuredProducts.map((product, i) => (
          <FeaturedShowcase key={i} product={product} />
        ))}
      </div>
    </div>
  )
}
