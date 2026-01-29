import { Link } from 'react-router-dom'
import './Sidebar.css'

const Sidebar = () => {
  return (
    <aside className="pc-sidebar">
      <div className="pc-sidebar-top">
        <div className="pc-logo">🐾 <span>PawCart</span></div>
        <p className="pc-tag">Everything for your pup</p>
      </div>

      <nav className="pc-cats">
        <h4 className="pc-cats-title">Categories</h4>
        <ul>
          <li><Link to="/shop?category=Food">Food</Link></li>
          <li><Link to="/shop?category=Treats">Treats</Link></li>
          <li><Link to="/shop?category=Toys">Toys</Link></li>
          <li><Link to="/shop?category=Grooming">Grooming</Link></li>
          <li><Link to="/shop?category=Accessories">Accessories</Link></li>
          <li><Link to="/shop?category=Beds">Beds</Link></li>
          <li><Link to="/shop?category=Training">Training</Link></li>
          <li><Link to="/shop?category=Health">Health</Link></li>
        </ul>
      </nav>

      <div className="pc-sidebar-cta">
        <Link to="/shop" className="btn btn-primary">Shop All</Link>
      </div>
    </aside>
  )
}

export default Sidebar
