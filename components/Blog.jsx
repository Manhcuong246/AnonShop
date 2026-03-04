const blogPosts = [
  {
    img: '/assets/images/blog-1.jpg',
    alt: 'Clothes Retail KPIs 2021 Guide for Clothes Executives',
    category: 'Fashion',
    title: 'Clothes Retail KPIs 2021 Guide for Clothes Executives.',
    author: 'Mr Admin',
    dateTime: '2022-04-06',
    date: 'Apr 06, 2022',
  },
  {
    img: '/assets/images/blog-2.jpg',
    alt: 'Curbside fashion Trends: How to Win the Pickup Battle.',
    category: 'Clothes',
    title: 'Curbside fashion Trends: How to Win the Pickup Battle.',
    author: 'Mr Robin',
    dateTime: '2022-01-18',
    date: 'Jan 18, 2022',
  },
  {
    img: '/assets/images/blog-3.jpg',
    alt: 'EBT vendors: Claim Your Share of SNAP Online Revenue.',
    category: 'Shoes',
    title: 'EBT vendors: Claim Your Share of SNAP Online Revenue.',
    author: 'Mr Selsa',
    dateTime: '2022-02-10',
    date: 'Feb 10, 2022',
  },
  {
    img: '/assets/images/blog-4.jpg',
    alt: 'Curbside fashion Trends: How to Win the Pickup Battle.',
    category: 'Electronics',
    title: 'Curbside fashion Trends: How to Win the Pickup Battle.',
    author: 'Mr Pawar',
    dateTime: '2022-03-15',
    date: 'Mar 15, 2022',
  },
]

export default function Blog() {
  return (
    <div className="blog">
      <div className="container">
        <div className="blog-container has-scrollbar">
          {blogPosts.map((post, index) => (
            <div className="blog-card" key={index}>
              <a href="#">
                <img
                  src={post.img}
                  alt={post.alt}
                  width="300"
                  className="blog-banner"
                />
              </a>
              <div className="blog-content">
                <a href="#" className="blog-category">{post.category}</a>
                <a href="#">
                  <h3 className="blog-title">{post.title}</h3>
                </a>
                <p className="blog-meta">
                  By <cite>{post.author}</cite> / <time dateTime={post.dateTime}>{post.date}</time>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
