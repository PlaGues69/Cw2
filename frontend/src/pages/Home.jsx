import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="page-container">
          <div className="hero-grid">
            <div className="hero-content">
              <span className="hero-badge">🐶 Pamper Your Pup 2026</span>
              <h1 className="hero-title">
                Premium Dog Products <br />
                <span className="text-highlight">Your Pup Deserves</span>
              </h1>
              <p className="hero-description">
                Discover everything your furry friend needs. From nutritious treats to cozy beds, premium toys to grooming essentials. Quality pet products you can trust.
              </p>
              <div className="hero-actions">
                <Link to="/shop" className="btn btn-primary btn-xl">
                  Shop Dog Products
                </Link>
                <Link to="/register" className="btn btn-outline btn-xl">
                  Join PawCart
                </Link>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">1000+</span>
                  <span className="stat-label">Dog Products</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">24/7</span>
                  <span className="stat-label">Pet Support</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Pup Approved</span>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="visual-circle-bg"></div>
              {/* Dog-themed visual representation */}
              <div className="hero-card-stack">
                <div className="glass-card card-1">
                  <div className="card-icon">🦴</div>
                  <div className="card-text">
                    <span>Treats & Chews</span>
                    <small>Yum Yum!</small>
                  </div>
                </div>
                <div className="glass-card card-2">
                  <div className="card-icon">🎾</div>
                  <div className="card-text">
                    <span>Fun Toys</span>
                    <small>Play Time!</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Horizontal Blocks */}
      <section className="features-section section-spacing">
        <div className="page-container">
          <div className="section-header text-center">
            <h2 className="section-title">Why PawCart? 🐾</h2>
            <div className="section-line"></div>
          </div>

          <div className="features-horizontal">
            <div className="feature-block">
              <div className="feature-icon-box">🚚</div>
              <div className="feature-info">
                <h3>Fast Delivery</h3>
                <p>Quick shipping so your pup doesn't wait</p>
              </div>
            </div>

            <div className="feature-block">
              <div className="feature-icon-box">💳</div>
              <div className="feature-info">
                <h3>Secure Checkout</h3>
                <p>Safe & easy payment options</p>
              </div>
            </div>

            <div className="feature-block">
              <div className="feature-icon-box">✅</div>
              <div className="feature-info">
                <h3>Quality Guaranteed</h3>
                <p>Only premium, pet-safe products</p>
              </div>
            </div>

            <div className="feature-block">
              <div className="feature-icon-box">❤️</div>
              <div className="feature-info">
                <h3>Pup Love</h3>
                <p>Every product chosen with care for your dog</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Category Section */}
      <section className="cta-section section-spacing">
        <div className="page-container">
          <div className="cta-grid">
            <div className="cta-card dark-card">
              <div className="cta-content">
                <h3>🍖 Nutritious Food</h3>
                <p>Healthy meals for happy pups.</p>
                <Link to="/shop?category=Food" className="link-arrow">Shop Food &rarr;</Link>
              </div>
            </div>
            <div className="cta-card light-card">
              <div className="cta-content">
                <h3>🎾 Fun Toys</h3>
                <p>Toys dogs absolutely love.</p>
                <Link to="/shop?category=Toys" className="link-arrow">Shop Toys &rarr;</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home