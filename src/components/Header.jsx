import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, Search, ShoppingBag, X, Leaf, ChevronDown, UserRound } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsNavRef = useRef(null);
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') setProductsOpen(false);
    }
    function handleOutsideClick(event) {
      if (productsNavRef.current && !productsNavRef.current.contains(event.target)) setProductsOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handleOutsideClick);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handleOutsideClick);
    };
  }, []);
  const { cartCount, search, setSearch } = useStore();
  const navigate = useNavigate();
  const submitSearch = event => {
    event.preventDefault();
    navigate(`/shop${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ''}`);
    setMenuOpen(false);
  };
  const productLinks = [
    ['All Plants', '/shop'],
    ['Fruit Plants', '/shop?category=fruit'],
    ['Flowering Plants', '/shop?category=flowering'],
    ['Indoor Plants', '/shop?category=indoor'],
    ['Outdoor Plants', '/shop?category=outdoor']
  ];
  const links = [['Home', '/'], ['Bulk Orders', '/bulk'], ['About Us', '/about'], ['Gallery', '/gallery'], ['Contact Us', '/contact']];
  return <>
    <div className="announcement"><span>Quality plants at affordable prices</span><span className="announcement-right">Retail and wholesale plants <span aria-hidden="true">·</span> <Link to="/bulk">Request a quotation</Link></span></div>
    <header className="site-header">
      <button className="icon-button mobile-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => { setMenuOpen(!menuOpen); if (menuOpen) setProductsOpen(false); }}>{menuOpen ? <X /> : <Menu />}</button>
      <Link to="/" className="brand" aria-label="Evergreen Nursery home"><span className="brand-mark"><Leaf size={22} /></span><span>Evergreen<span className="brand-sub">NURSERY</span></span></Link>
      <form className="header-search" onSubmit={submitSearch}><Search size={18} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search for Mango, Tulsi, Rose, Coconut and more" aria-label="Search products" /><button type="submit">Search</button></form>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        <NavLink to="/" onClick={() => { setProductsOpen(false); setMenuOpen(false); }}>Home</NavLink>
        <div ref={productsNavRef} className={`products-nav ${productsOpen ? 'is-open' : ''}`}>
          <button type="button" className="products-nav-toggle" aria-expanded={productsOpen} aria-haspopup="true" onClick={() => setProductsOpen(current => !current)}>
            Products <ChevronDown size={15} />
          </button>
          <div className="products-dropdown">
            {productLinks.map(([label, path]) => <NavLink key={path} to={path} onClick={() => { setProductsOpen(false); setMenuOpen(false); }}>{label}</NavLink>)}
          </div>
        </div>
        {links.slice(1).map(([label, path]) => <NavLink key={path} to={path} onClick={() => { setProductsOpen(false); setMenuOpen(false); }}>{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <Link to="/cart" className="icon-button" aria-label={`Basket, ${cartCount} items`}><ShoppingBag /><span className="count-badge">{cartCount}</span></Link>
        <Link to="/account" className="header-account" aria-label="Account"><UserRound size={18} /></Link>
      </div>
    </header>
  </>;
}
