import './Navbar.css'
import logo from '../../assets/logo.png'

const Navbar = ({ cartCount, onSearch }) => (
  <header className="navbar">
    <a className="brand" href="#top">
      <img src={logo} alt="Sattwa Himalayan" />
      <span>
        Sattwa
        <small>Himalayan</small>
      </span>
    </a>

    <nav>
      <a href="#collection">Shop</a>
      <a href="#story">Our story</a>
      <a href="#journal">Journal</a>
    </nav>

    <div className="nav-actions">
      <button aria-label="Search" onClick={onSearch}>
        ⌕
      </button>
      <button aria-label="Shopping basket" className="basket">
        Basket <span>{cartCount}</span>
      </button>
    </div>
  </header>
)

export default Navbar
