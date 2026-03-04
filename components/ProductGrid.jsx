const gridProducts = [
  {
    imgDefault: '/assets/images/products/jacket-3.jpg',
    imgHover: '/assets/images/products/jacket-4.jpg',
    alt: 'Mens Winter Leathers Jackets',
    badge: '15%',
    badgeClass: '',
    category: 'jacket',
    title: 'Mens Winter Leathers Jackets',
    stars: 3,
    price: '$48.00',
    oldPrice: '$75.00',
  },
  {
    imgDefault: '/assets/images/products/shirt-1.jpg',
    imgHover: '/assets/images/products/shirt-2.jpg',
    alt: 'Pure Garment Dyed Cotton Shirt',
    badge: 'sale',
    badgeClass: 'angle black',
    category: 'shirt',
    title: 'Pure Garment Dyed Cotton Shirt',
    stars: 3,
    price: '$45.00',
    oldPrice: '$56.00',
  },
  {
    imgDefault: '/assets/images/products/jacket-5.jpg',
    imgHover: '/assets/images/products/jacket-6.jpg',
    alt: 'MEN Yarn Fleece Full-Zip Jacket',
    badge: null,
    badgeClass: '',
    category: 'Jacket',
    title: 'MEN Yarn Fleece Full-Zip Jacket',
    stars: 3,
    price: '$58.00',
    oldPrice: '$65.00',
  },
  {
    imgDefault: '/assets/images/products/clothes-3.jpg',
    imgHover: '/assets/images/products/clothes-4.jpg',
    alt: 'Black Floral Wrap Midi Skirt',
    badge: 'new',
    badgeClass: 'angle pink',
    category: 'skirt',
    title: 'Black Floral Wrap Midi Skirt',
    stars: 5,
    price: '$25.00',
    oldPrice: '$35.00',
  },
  {
    imgDefault: '/assets/images/products/shoe-2.jpg',
    imgHover: '/assets/images/products/shoe-2_1.jpg',
    alt: "Casual Men's Brown shoes",
    badge: null,
    badgeClass: '',
    category: 'casual',
    title: "Casual Men's Brown shoes",
    stars: 5,
    price: '$99.00',
    oldPrice: '$105.00',
  },
  {
    imgDefault: '/assets/images/products/watch-3.jpg',
    imgHover: '/assets/images/products/watch-4.jpg',
    alt: 'Pocket Watch Leather Pouch',
    badge: 'sale',
    badgeClass: 'angle black',
    category: 'watches',
    title: 'Pocket Watch Leather Pouch',
    stars: 3,
    price: '$150.00',
    oldPrice: '$170.00',
  },
  {
    imgDefault: '/assets/images/products/watch-1.jpg',
    imgHover: '/assets/images/products/watch-2.jpg',
    alt: 'Smart watche Vital Plus',
    badge: null,
    badgeClass: '',
    category: 'watches',
    title: 'Smart watche Vital Plus',
    stars: 4,
    price: '$100.00',
    oldPrice: '$120.00',
  },
  {
    imgDefault: '/assets/images/products/party-wear-1.jpg',
    imgHover: '/assets/images/products/party-wear-2.jpg',
    alt: 'Womens Party Wear Shoes',
    badge: 'sale',
    badgeClass: 'angle black',
    category: 'party wear',
    title: 'Womens Party Wear Shoes',
    stars: 3,
    price: '$25.00',
    oldPrice: '$30.00',
  },
  {
    imgDefault: '/assets/images/products/jacket-1.jpg',
    imgHover: '/assets/images/products/jacket-2.jpg',
    alt: 'Mens Winter Leathers Jackets',
    badge: null,
    badgeClass: '',
    category: 'jacket',
    title: 'Mens Winter Leathers Jackets',
    stars: 4,
    price: '$32.00',
    oldPrice: '$45.00',
  },
  {
    imgDefault: '/assets/images/products/sports-2.jpg',
    imgHover: '/assets/images/products/sports-4.jpg',
    alt: 'Trekking & Running Shoes - black',
    badge: 'sale',
    badgeClass: 'angle black',
    category: 'sports',
    title: 'Trekking & Running Shoes - black',
    stars: 3,
    price: '$58.00',
    oldPrice: '$64.00',
  },
  {
    imgDefault: '/assets/images/products/shoe-1.jpg',
    imgHover: '/assets/images/products/shoe-1_1.jpg',
    alt: "Men's Leather Formal Wear shoes",
    badge: null,
    badgeClass: '',
    category: 'formal',
    title: "Men's Leather Formal Wear shoes",
    stars: 4,
    price: '$50.00',
    oldPrice: '$65.00',
  },
  {
    imgDefault: '/assets/images/products/shorts-1.jpg',
    imgHover: '/assets/images/products/shorts-2.jpg',
    alt: 'Better Basics French Terry Sweatshorts',
    badge: 'sale',
    badgeClass: 'angle black',
    category: 'shorts',
    title: 'Better Basics French Terry Sweatshorts',
    stars: 3,
    price: '$78.00',
    oldPrice: '$85.00',
  },
]

function StarIcons({ count }) {
  return (
    <div className="showcase-rating">
      {[1, 2, 3, 4, 5].map((i) => (
        <ion-icon key={i} name={i <= count ? 'star' : 'star-outline'}></ion-icon>
      ))}
    </div>
  )
}

export default function ProductGrid() {
  return (
    <div className="product-main">
      <h2 className="title">New Products</h2>
      <div className="product-grid">
        {gridProducts.map((product, index) => (
          <div className="showcase" key={index}>
            <div className="showcase-banner">
              <img
                src={product.imgDefault}
                alt={product.alt}
                width="300"
                className="product-img default"
              />
              <img
                src={product.imgHover}
                alt={product.alt}
                width="300"
                className="product-img hover"
              />

              {product.badge && (
                <p className={`showcase-badge${product.badgeClass ? ' ' + product.badgeClass : ''}`}>
                  {product.badge}
                </p>
              )}

              <div className="showcase-actions">
                <button className="btn-action">
                  <ion-icon name="heart-outline"></ion-icon>
                </button>
                <button className="btn-action">
                  <ion-icon name="eye-outline"></ion-icon>
                </button>
                <button className="btn-action">
                  <ion-icon name="repeat-outline"></ion-icon>
                </button>
                <button className="btn-action">
                  <ion-icon name="bag-add-outline"></ion-icon>
                </button>
              </div>
            </div>

            <div className="showcase-content">
              <a href="#" className="showcase-category">{product.category}</a>
              <h3>
                <a href="#" className="showcase-title">{product.title}</a>
              </h3>
              <StarIcons count={product.stars} />
              <div className="price-box">
                <p className="price">{product.price}</p>
                <del>{product.oldPrice}</del>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
