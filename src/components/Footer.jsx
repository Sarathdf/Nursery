import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Instagram, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><Link to="/" className="brand brand-light"><span className="brand-mark"><Leaf size={22} /></span><span>Evergreen<span className="brand-sub">NURSERY</span></span></Link><p>Quality plants for home gardens, farms and bulk requirements.<br />Demo nursery location: Andhra Pradesh, India.</p><a className="social-link" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={16} /> Follow along <ArrowUpRight size={14} /></a></div>
      <div className="footer-column"><h3>Explore</h3><Link to="/shop">Shop all plants</Link><Link to="/shop?category=houseplants">Houseplants</Link><Link to="/shop?category=trees">Trees & shrubs</Link><Link to="/gallery">Our nursery</Link></div>
      <div className="footer-column"><h3>Here to help</h3><Link to="/contact">Contact us</Link><Link to="/faq">FAQs & plant care</Link><Link to="/bulk">Trade & bulk orders</Link><Link to="/account">Your account</Link></div>
      <div className="footer-newsletter"><h3>Notes from the garden</h3><p>Seasonal tips, new arrivals, and a little inspiration.</p><Newsletter /></div>
    </div>
    <div className="footer-bottom"><span>© 2025 Evergreen Nursery. Grown with care.</span><span>Made for people who love plants <span aria-hidden="true">✳</span></span><Link to="/faq">Shipping & returns</Link></div>
  </footer>;
}

function Newsletter() {
  const [done, setDone] = useState(false);
  function submit(e) { e.preventDefault(); setDone(true); }
  return done ? <p className="newsletter-success">You're on the list — see you in your inbox.</p> : <form className="newsletter-form" onSubmit={submit}><input required type="email" placeholder="Your email address" aria-label="Your email address" /><button aria-label="Subscribe"><ArrowUpRight size={18} /></button></form>;
}

