import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext.jsx';

export const imageUrl = (image, width = 720) => `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;
const rupees = amount => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const saved = wishlist.some(item => item.id === product.id);
  return <article className="product-card">
    <div className="product-image-wrap">
      <Link to={`/product/${product.id}`} className="product-image"><img src={imageUrl(product.image, 700)} alt={product.name} loading="lazy" /></Link>
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <button className={`wishlist-button ${saved ? 'is-saved' : ''}`} onClick={() => toggleWishlist(product)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button>
      <button className="quick-add" onClick={() => addToCart(product)}><ShoppingBag size={15} /> Quick add</button>
    </div>
    <div className="product-meta"><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><span className="product-price">{rupees(product.price)}</span></div>
    {product.variety && <div className="product-variety">{product.variety}</div>}
    <div className="product-submeta"><span>{product.size}</span><span className="rating"><Star size={13} fill="currentColor" /> {product.rating}</span></div>
    {product.oldPrice && <div className="product-discount"><del>{rupees(product.oldPrice)}</del><span>{Math.round((1 - product.price / product.oldPrice) * 100)}% off</span></div>}
    <button className="card-add" onClick={() => addToCart(product)}><ShoppingBag size={15} /> Add to Cart</button>
  </article>;
}
