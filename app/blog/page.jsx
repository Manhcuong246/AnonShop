'use client'

import { blogPosts } from '../../data/products'

export default function BlogPage() {
  return (
    <section className="blog">
      <div className="container">
        <h2 className="title" style={{ marginBottom: '24px' }}>
          Blog &amp; Tin tức
        </h2>

        <div className="blog-container has-scrollbar" style={{ overflowX: 'visible', flexWrap: 'wrap' }}>
          {blogPosts.map((post) => (
            <article className="blog-card" key={post.id}>
              <a href="#">
                <img
                  src={post.image}
                  alt={post.title}
                  width="300"
                  className="blog-banner"
                />
              </a>
              <div className="blog-content">
                <a href="#" className="blog-category">
                  {post.category}
                </a>
                <a href="#">
                  <h3 className="blog-title">{post.title}</h3>
                </a>
                <p className="blog-meta">
                  By <cite>{post.author}</cite> /{' '}
                  <time dateTime={post.dateTime}>{post.date}</time> ·{' '}
                  <span>{post.readTime}</span>
                </p>
                <p className="text-sm" style={{ color: '#6b7280', marginTop: '8px' }}>
                  {post.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

