const categories = [
  { icon: '/assets/images/icons/dress.svg', alt: 'dress & frock', title: 'Dress & frock', count: 53 },
  { icon: '/assets/images/icons/coat.svg', alt: 'winter wear', title: 'Winter wear', count: 58 },
  { icon: '/assets/images/icons/cosmetics.svg', alt: 'cosmetics', title: 'Cosmetics', count: 35 },
  { icon: '/assets/images/icons/shoes.svg', alt: 'shoes', title: 'Shoes', count: 27 },
  { icon: '/assets/images/icons/jewelry.svg', alt: 'jewelry', title: 'Jewelry', count: 45 },
  { icon: '/assets/images/icons/perfume.svg', alt: 'perfume', title: 'Perfume', count: 14 },
  { icon: '/assets/images/icons/glasses.svg', alt: 'glasses & lens', title: 'Glasses & lens', count: 68 },
  { icon: '/assets/images/icons/shorts.svg', alt: 'shorts & jeans', title: 'Shorts & jeans', count: 84 },
  { icon: '/assets/images/icons/tee.svg', alt: 't-shirts', title: 'T-shirts', count: 35 },
  { icon: '/assets/images/icons/jacket.svg', alt: 'jacket', title: 'Jacket', count: 16 },
  { icon: '/assets/images/icons/watch.svg', alt: 'watch', title: 'Watch', count: 27 },
  { icon: '/assets/images/icons/hat.svg', alt: 'hat & caps', title: 'Hat & caps', count: 39 },
]

export default function Category() {
  return (
    <div className="category">
      <div className="container">
        <div className="category-item-container has-scrollbar">
          {categories.map((cat, index) => (
            <div className="category-item" key={index}>
              <div className="category-img-box">
                <img src={cat.icon} alt={cat.alt} width="30" />
              </div>
              <div className="category-content-box">
                <div className="category-content-flex">
                  <h3 className="category-item-title">{cat.title}</h3>
                  <p className="category-item-amount">({cat.count})</p>
                </div>
                <a href="#" className="category-btn">Show all</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
