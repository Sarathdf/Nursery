import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, ChevronRight, CircleHelp, Heart, Leaf, Minus, Plus, ShoppingBag, SlidersHorizontal, Sprout, Star, Truck, X } from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import ProductCard, { imageUrl } from './components/ProductCard.jsx';
import products from './data/products.json';
import categories from './data/categories.json';
import productPageDetails from './data/productPageDetails.json';
import { useStore } from './context/StoreContext.jsx';

const money = amount => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
const categoryName = id => categories.find(category => category.id === id)?.name || id;

export default function App() {
  const { notice } = useStore();
  return <div className="app-shell"><Header /><main><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/shop" element={<ShopPage />} />
    <Route path="/product/:id" element={<ProductPage />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/wishlist" element={<WishlistPage />} />
    <Route path="/checkout" element={<CheckoutPage />} />
    <Route path="/account" element={<AccountPage />} />
    <Route path="/bulk" element={<BulkPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/gallery" element={<GalleryPage />} />
    <Route path="/faq" element={<FaqPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="*" element={<NotFound />} />
  </Routes></main><Footer />{notice && <div className="toast" role="status"><Check size={17} />{notice}</div>}</div>;
}

function PageIntro({ eyebrow, title, copy, className = '' }) {
  return <div className={`page-intro ${className}`}><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{copy && <p>{copy}</p>}</div>;
}

function HomePage() {
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setHeroSlideIndex(index => (index + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);
  const featured = products.filter(product => product.category !== 'garden').slice(0, 5);
  const fruit = products.filter(product => product.category === 'fruit').slice(0, 5);
  const flowering = products.filter(product => product.category === 'flowering').slice(0, 5);
  const indoor = products.filter(product => product.category === 'indoor').slice(0, 5);
  const plantCount = products.filter(product => product.category !== 'garden').length;
  const heroSlides = [
    { eyebrow: 'QUALITY PLANTS AT AFFORDABLE PRICES', title: 'Plants for Home, Garden and Agriculture', copy: 'Fruit plants, flowering plants and nursery essentials for homes and farms.', image: 'photo-1416879595882-3373a0480b5b', link: '/shop', action: 'Shop Plants' },
    { eyebrow: 'SAFE PLANT DELIVERY', title: 'Plants Packed with Care', copy: 'Careful packing for available delivery locations across India.', image: 'photo-1448375240586-882707db888b', link: '/shop', action: 'Browse Plants' },
    { eyebrow: 'HEALTHY NURSERY PLANTS', title: 'Choose Plants for Your Garden', copy: 'Explore fruit, flowering, indoor and outdoor plants for your space.', image: 'photo-1501004318641-b39e6451bec6', link: '/shop', action: 'View All Plants' },
    { eyebrow: 'RETAIL AND WHOLESALE', title: 'Bulk Plant Supply for Farms', copy: 'Ask us about varieties, quantities, preferred sizes and transportation.', image: 'photo-1472396961693-142e6e269027', link: '/bulk', action: 'Bulk Enquiry' }
  ];
  const activeSlide = heroSlides[heroSlideIndex];
  return <>
    <section className="promo-banner" aria-roledescription="carousel" aria-label="Nursery highlights"><img key={activeSlide.image} src={imageUrl(activeSlide.image, 1800)} alt="Plants at an Indian nursery" /><div className="promo-content" aria-live="polite"><span className="eyebrow eyebrow-light">{activeSlide.eyebrow}</span><h1>{activeSlide.title}</h1><p>{activeSlide.copy}</p><div className="hero-actions"><Link className="button button-cream" to={activeSlide.link}>{activeSlide.action} <ArrowRight size={17} /></Link><Link className="button button-outline-light" to={activeSlide.link === '/bulk' ? '/shop' : '/bulk'}>{activeSlide.link === '/bulk' ? 'Shop Plants' : 'Bulk Enquiry'} <ArrowRight size={17} /></Link></div></div><div className="hero-carousel-controls"><button type="button" className="hero-carousel-arrow" aria-label="Previous slide" onClick={() => setHeroSlideIndex(index => (index + heroSlides.length - 1) % heroSlides.length)}><ArrowLeft size={18} /></button><div className="hero-carousel-dots">{heroSlides.map((slide, index) => <button key={slide.eyebrow} type="button" aria-label={`Show slide: ${slide.eyebrow}`} aria-current={index === heroSlideIndex ? 'true' : undefined} onClick={() => setHeroSlideIndex(index)} />)}</div><button type="button" className="hero-carousel-arrow" aria-label="Next slide" onClick={() => setHeroSlideIndex(index => (index + 1) % heroSlides.length)}><ArrowRight size={18} /></button></div></section>
    <section className="section home-categories"><div className="section-heading"><div><span className="eyebrow">SHOP BY CATEGORY</span><h2>Choose Your Plants</h2></div><Link className="arrow-link" to="/shop">View all plants <ArrowRight size={16} /></Link></div><div className="category-grid">{categories.map(category => <Link className="category-tile" to={`/shop?category=${category.id}`} key={category.id}><img src={imageUrl(category.image, 900)} alt="" /><span className="category-overlay"></span><span className="category-copy"><strong>{category.name}</strong><span>{category.description}</span></span></Link>)}</div></section>
    <section className="section featured-section"><div className="section-heading"><div><span className="eyebrow">BEST SELLING</span><h2>Frequently Purchased Plants</h2></div><Link className="arrow-link" to="/shop">View all <ArrowRight size={16} /></Link></div><div className="product-grid">{featured.map(product => <ProductCard key={product.id} product={product} />)}</div></section>
    <section className="section featured-section" id="shop-featured"><div className="section-heading"><div><span className="eyebrow">POPULAR PLANTS</span><h2>Popular Fruit Plants</h2></div><Link className="arrow-link" to="/shop?category=fruit">View all fruit plants <ArrowRight size={16} /></Link></div><div className="product-grid">{fruit.map(product => <ProductCard key={product.id} product={product} />)}</div></section>
    <section className="section"><div className="section-heading"><div><span className="eyebrow">FLOWERING PLANTS</span><h2>Flowers for Your Garden</h2></div><Link className="arrow-link" to="/shop?category=flowering">View all <ArrowRight size={16} /></Link></div><div className="product-grid">{flowering.map(product => <ProductCard key={product.id} product={product} />)}</div></section>
    <section className="section featured-section"><div className="section-heading"><div><span className="eyebrow">INDOOR AND OUTDOOR</span><h2>Plants for Home and Garden</h2></div><Link className="arrow-link" to="/shop?category=indoor">View all plants <ArrowRight size={16} /></Link></div><div className="product-grid">{indoor.map(product => <ProductCard key={product.id} product={product} />)}</div></section>
    <section className="bulk-callout"><div><span className="eyebrow eyebrow-light">WHOLESALE AND BULK ORDERS</span><h2>Bulk Plant Supply</h2><p>Fruit plant supply, avenue plantation, farm requirements and transportation enquiries.</p><Link className="button button-cream" to="/bulk">Request Quotation <ArrowRight size={17} /></Link></div><img src={imageUrl('photo-1448375240586-882707db888b', 1000)} alt="Plants in a commercial nursery" /></section>
    <section className="story-band"><div className="story-image"><img src={imageUrl('photo-1448375240586-882707db888b', 1100)} alt="Indian commercial nursery plants" /></div><div className="story-copy"><span className="eyebrow">ABOUT OUR NURSERY</span><h2>Practical plant supply for every customer</h2><p>Evergreen Nursery is presented as a demonstration Indian nursery business, supplying healthy plants for homes, gardens, farms and commercial projects.</p><Link className="button button-outline" to="/about">About Us <ArrowRight size={16} /></Link></div></section>
    <section className="review-section"><span className="eyebrow">CUSTOMER REVIEWS</span><div className="review-stars">★★★★★</div><blockquote>“The plants were healthy and packed carefully. The variety and prices were clearly listed.”</blockquote><span className="review-author">DEMO CUSTOMER REVIEW</span></section>
    <section className="achievement-section" aria-labelledby="achievement-title">
      <div className="achievement-intro">
        <span className="eyebrow eyebrow-light">OUR ACHIEVEMENTS</span>
        <h2 id="achievement-title">A growing collection for every garden</h2>
        <p>Catalog figures reflect the products and categories currently listed on our site.</p>
      </div>
      <div className="achievement-stats">
        <article className="achievement-stat"><strong>{products.length}</strong><h3>Products listed</h3><p>Plants and gardening essentials</p></article>
        <article className="achievement-stat"><strong>{plantCount}</strong><h3>Plant listings</h3><p>Across a range of plant groups</p></article>
        <article className="achievement-stat"><strong>{categories.length}</strong><h3>Categories</h3><p>Browse the current catalog</p></article>
      </div>
    </section>
  </>;
}

function ShopPage() {
  const [params, setParams] = useSearchParams();
  const { search } = useStore();
  const initialQuery = params.get('search') || '';
  const [query, setQuery] = useState(initialQuery || search);
  const [sort, setSort] = useState('featured');
  const selectedCategory = params.get('category') || 'all';
  const [maxPrice, setMaxPrice] = useState(10000);
  useEffect(() => setQuery(initialQuery || search), [initialQuery, search]);
  const filtered = useMemo(() => {
    let result = products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const term = query.trim().toLowerCase();
      const matchesSearch = !term || `${product.name} ${product.description} ${product.category} ${product.light} ${product.variety || ''} ${product.regionalName || ''} ${product.scientificName || ''} ${product.aliases || ''}`.toLowerCase().includes(term);
      return matchesCategory && matchesSearch && product.price <= maxPrice;
    });
    if (sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-high') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [selectedCategory, query, maxPrice, sort]);
  function chooseCategory(id) { setParams(id === 'all' ? {} : { category: id }); }
  return <div className="shop-page"><PageIntro eyebrow="PLANTS AND GARDEN PRODUCTS" title={selectedCategory === 'all' ? 'Shop Plants' : categoryName(selectedCategory)} copy="Search by common name, regional name or plant variety." /><div className="shop-layout"><aside className="shop-sidebar"><div className="filter-title"><SlidersHorizontal size={17} /> Filters</div><div className="filter-group category-filter"><h3>Plant category</h3><button className={selectedCategory === 'all' ? 'active' : ''} onClick={() => chooseCategory('all')}>All plants <span>{products.length}</span></button>{categories.map(category => <button key={category.id} className={selectedCategory === category.id ? 'active' : ''} onClick={() => chooseCategory(category.id)}>{category.name}<span>{products.filter(p => p.category === category.id).length}</span></button>)}</div><div className="filter-group price-filter"><h3>Price range</h3><input className="range-input" type="range" min="10" max="10000" value={maxPrice} onChange={event => setMaxPrice(Number(event.target.value))} /><div className="range-labels"><span>{money(10)}</span><span>Up to {money(maxPrice)}</span></div></div></aside><div className="shop-results"><div className="shop-toolbar"><div className="shop-search"><span>{filtered.length} products</span><div className="inline-search"><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search Mango, Mamidi, Tulsi..." aria-label="Search products" />{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={15} /></button>}</div></div><label className="sort-select">Sort by <select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Popularity</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">New arrivals</option></select><ChevronDown size={15} /></label></div>{filtered.length ? <div className="product-grid shop-product-grid">{filtered.map(product => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><Sprout size={30} /><h2>No plants found.</h2><p>Try another name or clear your filters.</p><button className="button button-dark" onClick={() => { setQuery(''); setMaxPrice(10000); chooseCategory('all'); }}>Clear filters</button></div>}</div></div></div>;
}

function ProductPage() {
  const { id } = useParams();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);
  const product = products.find(item => item.id === id);
  const { addToCart, wishlist, toggleWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState('details');
  if (!product) return <NotFound />;
  const saved = wishlist.some(item => item.id === id);
  const related = products.filter(item => item.category === product.category && item.id !== id).slice(0, 4);
  const isPlant = product.category !== 'garden';
  const storyTitle = productPageDetails.kesarAbout && product.id === 'p01'
    ? productPageDetails.kesarAbout.title
    : `About ${product.type ? `${product.type} ` : ''}${product.name}${product.variety && product.variety.toLowerCase() !== product.name.toLowerCase() ? ` — ${product.variety}` : ''}`;
  const storyParagraphs = productPageDetails.kesarAbout && product.id === 'p01'
    ? productPageDetails.kesarAbout.paragraphs
    : [
        product.description,
        [
          isPlant && product.type && `Plant type: ${product.type}`,
          product.variety && `${isPlant ? 'Variety' : 'Option'}: ${product.variety}`,
          product.size && `${isPlant ? 'Listed size' : 'Product size'}: ${product.size}`,
          isPlant && product.light && `Light: ${product.light}`
        ].filter(Boolean).join(' · ')
      ].filter(Boolean);
  const sampleReviews = [
    { name: 'Sample customer', rating: 5, text: `${product.name} arrived as described. The packaging was neat, and the overall experience was good.` },
    { name: 'Demo reviewer', rating: 4, text: `I am happy with this ${product.name}. It matched what I expected from the product details.` }
  ];
  const plantFacts = [
    isPlant && product.regionalName && { label: 'Telugu / Local Name', value: product.regionalName },
    isPlant && product.type && { label: 'Plant Type', value: product.type },
    isPlant && product.scientificName && { label: 'Botanical Name', value: product.scientificName },
    { label: 'Category', value: <Link to={`/shop?category=${product.category}`}>{categoryName(product.category)}</Link> },
    { label: isPlant ? 'Plant Height' : 'Product Size', value: product.plantHeight || product.size },
    isPlant && { label: 'Bag Sizes', value: product.bagSizes?.join(', ') || productPageDetails.bagSizeInquiry },
    { label: 'Supply', value: productPageDetails.supply },
    { label: 'Wholesale Pricing', value: productPageDetails.wholesalePricing }
  ].filter(Boolean);
  return (
    <div className="product-page">
      <div className="breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><Link to={`/shop?category=${product.category}`}>{categoryName(product.category)}</Link><ChevronRight size={14} /><span>{product.name}</span></div>
      <div className="product-detail">
        <div className="product-left-column">
          <div className="detail-image"><img src={imageUrl(product.image, 1200)} alt={product.name} /><span className="detail-image-tag"><Leaf size={13} /> GROWN WITH CARE</span></div>
          <section className="product-story">
            <h2>{storyTitle}</h2>
            {storyParagraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <div className="product-story-links">
              <Link to="/bulk">Add to a quote request</Link>
              <Link to="/shop">Browse the product catalogue</Link>
              <Link to={`/shop?category=${product.category}`}>Browse more {categoryName(product.category).toLowerCase()}</Link>
              {product.scientificName && <a href={`https://en.wikipedia.org/wiki/${encodeURIComponent(product.scientificName.replace(/ /g, '_'))}`} target="_blank" rel="noreferrer">Botanical reference</a>}
            </div>
          </section>
          <section className="product-reviews" aria-labelledby="product-reviews-title">
            <div className="product-reviews-heading">
              <div>
                <h2 id="product-reviews-title">Customer reviews</h2>
                <p>Sample content for preview only; these are not verified customer reviews.</p>
              </div>
              <span className="product-reviews-badge">SAMPLE</span>
            </div>
            <div className="product-review-list">
              {sampleReviews.map(review => (
                <article className="product-review" key={review.name}>
                  <div className="product-review-stars" aria-label={`${review.rating} out of 5 stars`}>
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                  <p>{review.text}</p>
                  <span>{review.name}</span>
                </article>
              ))}
            </div>
          </section>
        </div>
        <div className="detail-info">
          <span className="eyebrow">{categoryName(product.category).toUpperCase()}</span>
          <h1>{product.name}</h1>
          <div className="detail-rating"><span>★★★★★</span> {product.rating} <span className="muted">({product.reviews} reviews)</span></div>
          <div className="detail-price">{money(product.price)} {product.oldPrice > product.price && <><del>{money(product.oldPrice)}</del><span className="detail-discount">{Math.round((1 - product.price / product.oldPrice) * 100)}% off</span></>}</div>
          <p className="detail-description">{product.description}</p>
          <dl className="product-facts">{plantFacts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
          {isPlant && <Link className="button button-outline wholesale-quote-link" to="/bulk">Request Wholesale Quotation <ArrowRight size={16} /></Link>}
          <div className="plant-spec"><span><Sprout size={16} /> {product.size}</span><span><span className="sun-icon">☼</span> {product.light} light</span><span><Truck size={16} /> Ships with care</span></div>
          <div className="detail-purchase">
            <div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={15} /></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}><Plus size={15} /></button></div>
            <button className="button button-dark add-cart-button" onClick={() => addToCart(product, quantity)}><ShoppingBag size={17} /> Add to basket · {money(product.price * quantity)}</button>
            <button className={`detail-wishlist ${saved ? 'is-saved' : ''}`} onClick={() => toggleWishlist(product)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={20} fill={saved ? 'currentColor' : 'none'} /></button>
          </div>
          <p className="delivery-note"><Truck size={15} /> Free delivery on eligible orders above {money(1500)} <Link to="/faq">Details</Link></p>
          <div className="detail-accordions">
            <button onClick={() => setTab(tab === 'details' ? '' : 'details')}><span>Plant details & care</span><Plus size={16} /></button>
            {tab === 'details' && <p>Give your {product.name} a home with {product.light.toLowerCase()} light. Water when the top of the soil feels dry and let excess water drain away. Your plant arrives carefully packed in its nursery pot.</p>}
            <button onClick={() => setTab(tab === 'shipping' ? '' : 'shipping')}><span>Shipping & our plant promise</span><Plus size={16} /></button>
            {tab === 'shipping' && <p>We pack each plant by hand and ship early in the week. If anything arrives less than happy, tell us within 7 days and we'll make it right.</p>}
          </div>
        </div>
      </div>
      <section className="section related-products"><div className="section-heading"><div><span className="eyebrow">A FEW MORE GOOD THINGS</span><h2>You might love these, too.</h2></div><Link className="arrow-link" to="/shop">Shop all <ArrowRight size={16} /></Link></div><div className="product-grid">{related.map(item => <ProductCard product={item} key={item.id} />)}</div></section>
    </div>
  );
}

function CartPage() {
  const { cart, subtotal, updateQuantity, removeFromCart } = useStore();
  const shipping = subtotal >= 1500 || subtotal === 0 ? 0 : 99;
  return <div className="standard-page"><PageIntro eyebrow="YOUR CART" title="Shopping Cart" copy={cart.length ? 'Review plants before checkout.' : 'Your cart is empty.'} />{cart.length ? <div className="cart-layout"><div className="cart-items">{cart.map(item => <article className="cart-row" key={item.id}><Link to={`/product/${item.id}`} className="cart-thumb"><img src={imageUrl(item.image, 320)} alt={item.name} /></Link><div className="cart-product-info"><Link to={`/product/${item.id}`} className="cart-product-name">{item.name}</Link><span>{item.variety || item.size} · {categoryName(item.category)}</span><button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button></div><div className="cart-qty"><button aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={14} /></button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={14} /></button></div><strong className="cart-line-price">{money(item.price * item.quantity)}</strong></article>)}<Link to="/shop" className="continue-link"><ArrowLeft size={15} /> Continue Shopping</Link></div><aside className="order-summary"><h2>Order Summary</h2><div><span>Product total</span><span>{money(subtotal)}</span></div><div><span>Delivery charges</span><span>{shipping === 0 ? 'Free' : money(shipping)}</span></div>{shipping > 0 && <p className="shipping-hint">{money(1500 - subtotal)} more for free delivery.</p>}<div className="summary-total"><strong>Final amount</strong><strong>{money(subtotal + shipping)}</strong></div><Link className="button button-dark full-button" to="/checkout">Proceed to Checkout <ArrowRight size={17} /></Link></aside></div> : <div className="empty-state"><ShoppingBag size={34} /><Link className="button button-dark" to="/shop">Shop Plants <ArrowRight size={16} /></Link></div>}</div>;
}

function WishlistPage() {
  const { wishlist } = useStore();
  return <div className="standard-page"><PageIntro eyebrow="SAVED FOR A SUNNY DAY" title="Your wishlist." copy="Keep the plants and garden things you love in one happy place." />{wishlist.length ? <div className="product-grid wishlist-grid">{wishlist.map(product => <ProductCard product={product} key={product.id} />)}</div> : <div className="empty-state"><Heart size={34} /><h2>Nothing saved just yet.</h2><p>Tap the little heart on anything you love.</p><Link className="button button-dark" to="/shop">Explore the collection</Link></div>}</div>;
}

function CheckoutPage() {
  const { cart, subtotal, setUser, setNotice, clearCart } = useStore();
  const [complete, setComplete] = useState(false);
  const navigate = useNavigate();
  if (!cart.length && !complete) return <Navigate to="/cart" replace />;
  function submit(e) { e.preventDefault(); const data = new FormData(e.currentTarget); setUser({ name: data.get('name'), email: data.get('email') }); clearCart(); setComplete(true); setNotice('Your order has been received'); }
  const shipping = subtotal >= 1500 ? 0 : 99;
  return <div className="standard-page checkout-page"><PageIntro eyebrow="DEMO CHECKOUT" title={complete ? 'Thank you for your order.' : 'Delivery Details'} copy={complete ? 'Your demo order has been confirmed.' : 'Enter an Indian address for this demonstration checkout.'} />{complete ? <div className="success-panel"><span className="success-icon"><Check /></span><h2>Demo order confirmed</h2><p>Order EVG-{Math.floor(100000 + Math.random() * 900000)} confirmed. No payment was collected.</p><button className="button button-dark" onClick={() => navigate('/shop')}>Continue Shopping <ArrowRight size={16} /></button></div> : <div className="checkout-layout"><form className="checkout-form" onSubmit={submit}><h2>Contact Information</h2><div className="form-two-col"><label>Full name *<input name="name" autoComplete="name" required /></label><label>Indian mobile number *<input name="phone" type="tel" inputMode="tel" pattern="[0-9]{10}" placeholder="+91 XXXXX XXXXX" required /></label></div><label>Email address (optional)<input name="email" type="email" autoComplete="email" /></label><h2>Delivery Address</h2><label>House or door number *<input name="house" required /></label><label>Street or village *<input name="address" required /></label><div className="form-two-col"><label>Landmark<input name="landmark" /></label><label>Town or city *<input name="city" required /></label></div><div className="form-two-col"><label>Mandal or taluk<input name="mandal" /></label><label>District *<input name="district" required /></label></div><div className="form-two-col"><label>State *<select name="state" required defaultValue=""><option value="" disabled>Select state</option>{["Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal","Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"].map(state => <option key={state}>{state}</option>)}</select></label><label>PIN code *<input name="zip" inputMode="numeric" pattern="[0-9]{6}" required placeholder="6-digit PIN code" /></label></div><label>Delivery instructions<textarea name="instructions" rows="3" /></label><div className="payment-demo"><Leaf size={17} /><span>Demo order - no payment collected</span></div><button className="button button-dark full-button">Place Demo Order · {money(subtotal + shipping)}</button></form><aside className="checkout-items"><h2>Order Summary ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</h2>{cart.map(item => <div className="checkout-item" key={item.id}><img src={imageUrl(item.image, 180)} alt="" /><span className="checkout-quantity">{item.quantity}</span><span>{item.name}</span><strong>{money(item.price * item.quantity)}</strong></div>)}<div className="summary-total"><strong>Product total</strong><strong>{money(subtotal)}</strong></div><div className="summary-total"><strong>Delivery charges</strong><strong>{shipping ? money(shipping) : 'Free'}</strong></div><div className="summary-total"><strong>Final amount</strong><strong>{money(subtotal + shipping)}</strong></div></aside></div>}</div>;
}

function AccountPage() {
  const { user, setUser, setNotice } = useStore();
  const [signedOut, setSignedOut] = useState(false);
  function submit(e) { e.preventDefault(); const data = new FormData(e.currentTarget); setUser({ name: data.get('name'), email: data.get('email') }); setSignedOut(false); setNotice('Welcome to Evergreen, ' + data.get('name')); }
  return <div className="standard-page account-page"><div className="account-card"><span className="account-icon"><Leaf /></span>{user && !signedOut ? <><span className="eyebrow">YOUR EVERGREEN ACCOUNT</span><h1>Welcome back, {user.name}.</h1><p>You’re signed in with {user.email}. This is a demo account saved on this device.</p><div className="account-links"><Link to="/cart">Your basket <ArrowRight size={15} /></Link><Link to="/wishlist">Saved plants <ArrowRight size={15} /></Link></div><button className="button button-outline" onClick={() => { setUser(null); setSignedOut(true); }}>Sign out</button></> : <><span className="eyebrow">A LITTLE MORE PERSONAL</span><h1>Welcome, plant person.</h1><p>Sign in or create a demo account to keep your garden growing.</p><form className="account-form" onSubmit={submit}><label>Your name<input name="name" required placeholder="e.g. Alex Green" /></label><label>Email address<input name="email" type="email" required placeholder="you@example.com" /></label><button className="button button-dark full-button">Continue with email <ArrowRight size={16} /></button></form><small className="demo-caption">Demo sign-in only. No password required.</small></>}</div></div>;
}

function BulkPage() {
  const [submitted, setSubmitted] = useState(false);
  function submit(e) { e.preventDefault(); setSubmitted(true); }
  return <><section className="bulk-hero"><img src={imageUrl('photo-1448375240586-882707db888b', 1800)} alt="Plants in an Indian commercial nursery" /><div className="bulk-hero-shade"></div><div><span className="eyebrow eyebrow-light">WHOLESALE PLANTS</span><h1>Bulk Plant<br />Supply</h1><p>Farm plantation, fruit plants, avenue plantation, landscaping and transportation enquiries.</p></div></section><div className="bulk-page section"><div className="bulk-benefits"><h2>Wholesale and<br />Bulk Orders</h2><p>Submit plant varieties, quantities and delivery requirements in one enquiry.</p><div><Check /> Fruit and farm plant supply</div><div><Check /> Avenue and agricultural plantation</div><div><Check /> Transportation and minimum quantity enquiries</div><Link className="text-arrow" to="/contact">Contact the Nursery <ArrowRight size={15} /></Link></div><div className="form-card">{submitted ? <div className="form-success"><span><Check /></span><h2>Enquiry submitted.</h2><p>This is a demo enquiry only.</p><button className="text-arrow" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowRight size={15} /></button></div> : <><span className="eyebrow">REQUEST QUOTATION</span><h2>Bulk Order Enquiry</h2><form className="stacked-form" onSubmit={submit}><label>Customer or business name *<input name="name" required /></label><div className="form-two-col"><label>Mobile number *<input name="phone" type="tel" pattern="[0-9]{10}" required /></label><label>Village or town *<input name="town" required /></label></div><div className="form-two-col"><label>Mandal<input name="mandal" /></label><label>District *<input name="district" required /></label></div><label>State *<input name="state" defaultValue="Andhra Pradesh" required /></label><label>Required plant names and varieties *<textarea name="plants" rows="3" required placeholder="Example: 500 Banganapalli mango plants" /></label><label>Plant quantity *<select name="quantity" required defaultValue=""><option value="" disabled>Select quantity</option><option>50</option><option>100</option><option>500</option><option>1,000</option><option>Custom quantity</option></select></label><div className="form-two-col"><label>Preferred plant size<input name="size" /></label><label>Required delivery date<input name="date" type="date" /></label></div><label>Transportation requirements<textarea name="transport" rows="2" /></label><label>Additional information<textarea name="message" rows="3" /></label><div className="bulk-actions"><button className="button button-dark full-button">Request Quotation</button><a className="button button-outline full-button" href="https://wa.me/919999999999?text=I%20want%20to%20make%20a%20bulk%20plant%20enquiry" target="_blank" rel="noreferrer">WhatsApp Enquiry</a></div></form></>}</div></div><section className="bulk-note"><Sprout /><p>Minimum bulk quantities and wholesale prices are available on enquiry.</p></section></>;
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  function submit(e) { e.preventDefault(); setSent(true); }
  return <div className="standard-page contact-page"><PageIntro eyebrow="CONTACT THE NURSERY" title="Plant enquiry and customer support" copy="Ask for plant availability, prices, delivery or bulk requirements." /><div className="contact-layout"><div className="contact-info"><div><span className="contact-icon"><CircleHelp /></span><h2>Evergreen Nursery</h2><p>Demo address in Andhra Pradesh, India.<br />Village / Mandal / District / Andhra Pradesh - 000000</p><a href="mailto:hello@evergreennursery.example">hello@evergreennursery.example</a><a href="tel:+919999999999">+91 99999 99999</a></div><div className="visit-card"><span className="eyebrow">WORKING HOURS</span><p>Monday–Saturday<br />8:30 AM–6:00 PM</p><span>Sunday: Closed</span></div><Link className="text-arrow" to="/bulk">Request a bulk quotation <ArrowRight size={15} /></Link></div><div className="form-card">{sent ? <div className="form-success"><span><Check /></span><h2>Enquiry received.</h2><p>This demo message has been submitted locally.</p><button className="text-arrow" onClick={() => setSent(false)}>Send another message <ArrowRight size={15} /></button></div> : <><span className="eyebrow">CONTACT ENQUIRY</span><h2>What do you need?</h2><form className="stacked-form" onSubmit={submit}><div className="form-two-col"><label>Your name<input name="name" required /></label><label>Mobile number<input name="phone" type="tel" pattern="[0-9]{10}" required /></label></div><label>Village or town<input name="town" /></label><label>Enquiry type<select defaultValue="" required><option disabled value="">Choose a topic</option><option>Plant availability</option><option>Delivery enquiry</option><option>Bulk plant supply</option><option>Plant care help</option><option>Other enquiry</option></select></label><label>Your message<textarea rows="5" required /></label><button className="button button-dark full-button">Send Enquiry <ArrowRight size={16} /></button></form></>}</div></div></div>;
}

const galleryImages = [
  ['photo-1485955900006-10f4d324d411', 'A little green, everywhere'],
  ['photo-1497250681960-ef046c08a56e', 'Fresh arrivals from the greenhouse'],
  ['photo-1416879595882-3373a0480b5b', 'A perfect afternoon in the garden'],
  ['photo-1501004318641-b39e6451bec6', 'Room to grow'],
  ['photo-1448375240586-882707db888b', 'Rooted in the Pacific Northwest'],
  ['photo-1494438639946-1ebd1d20bf85', 'Find your favorite leaf'],
  ['photo-1459411552884-841db9b3cc2a', 'Small plants, big joy'],
  ['photo-1470252649378-9c29740c9fa8', 'Grown slowly, with care'],
  ['photo-1509423350716-97f9360b4e09', 'A sunnier kind of day']
];

function GalleryPage() {
  const [active, setActive] = useState(null);
  function move(direction) { setActive((active + direction + galleryImages.length) % galleryImages.length); }
  return <div className="gallery-page"><PageIntro eyebrow="A PEEK INTO OUR WORLD" title="A little more green, every day." copy="From the greenhouse to your home, here’s what life looks like around here." /><div className="gallery-grid">{galleryImages.map(([image, alt], index) => <button className={`gallery-tile gallery-tile-${index % 4}`} key={image} onClick={() => setActive(index)} aria-label={`View photo: ${alt}`}><img src={imageUrl(image, 850)} alt={alt} loading="lazy" /><span>{alt}</span></button>)}</div>{active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setActive(null)}><button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close image"><X /></button><button className="lightbox-prev" onClick={e => { e.stopPropagation(); move(-1); }} aria-label="Previous image"><ArrowLeft /></button><figure onClick={e => e.stopPropagation()}><img src={imageUrl(galleryImages[active][0], 1600)} alt={galleryImages[active][1]} /><figcaption>{galleryImages[active][1]} <span>{active + 1} / {galleryImages.length}</span></figcaption></figure><button className="lightbox-next" onClick={e => { e.stopPropagation(); move(1); }} aria-label="Next image"><ArrowRight /></button></div>}</div>;
}

const faqs = [
  ['How do I know which plant is right for me?', 'Start with the light in your space and how often you like to water. Every product includes a light guide, and our plant people are always happy to help you choose.'],
  ['How are plants shipped?', 'We carefully wrap and box each plant in our nursery. We ship early in the week to avoid weekend delays, and send tracking as soon as your order is on its way.'],
  ['What if my plant arrives unhappy?', 'We want you to love what arrives. If a plant is damaged or not looking its best, email us a photo within 7 days and we’ll make it right.'],
  ['How often should I water my new plant?', 'It depends on the plant and your home. A good rule is to check the soil first — most plants prefer to dry a little between waterings rather than stay soggy.'],
  ['Can I pick up my order at the nursery?', 'Absolutely. Choose local pickup when you check out and we’ll email you when your plants are ready. Our nursery is open Tuesday through Saturday.'],
  ['Do you offer wholesale or bulk orders?', 'Yes! We work with shops, workplaces, event planners, and landscape professionals. Tell us a little about your project on our trade page.'],
  ['Do you ship outside the United States?', 'At this time we ship within the contiguous United States. Some trees and larger items may have additional regional restrictions.'],
  ['Can I change or cancel my order?', 'We prepare orders quickly, but contact us as soon as possible and we’ll do our best to help before your order ships.']
];

function FaqPage() {
  const [open, setOpen] = useState(0);
  return <div className="faq-page"><PageIntro eyebrow="A FEW HELPFUL THINGS" title="Good questions, good answers." copy="Plant care, shipping, and all the in-between bits." /><div className="faq-layout"><aside><span className="eyebrow">NEED A HAND?</span><h2>We’re people people.</h2><p>Still wondering about something? We’d love to hear from you.</p><Link className="button button-dark" to="/contact">Ask us anything <ArrowRight size={15} /></Link></aside><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${open === index ? 'faq-open' : ''}`} key={question}><button onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}><span>{question}</span><span className="faq-toggle">{open === index ? '−' : '+'}</span></button>{open === index && <p>{answer}</p>}</div>)}</div></div></div>;
}

function AboutPage() {
  return <div className="about-page"><section className="about-hero"><img src={imageUrl('photo-1448375240586-882707db888b', 1800)} alt="Plants in an Indian nursery" /><div className="about-hero-overlay"></div><div><span className="eyebrow eyebrow-light">DEMONSTRATION NURSERY</span><h1>Practical Plants<br />for Indian Customers</h1></div></section><section className="about-story section"><div><span className="eyebrow">ABOUT US</span><h2>Plants for Homes, Gardens and Farms</h2></div><div><p>Evergreen Nursery is a demonstration Indian nursery website. It presents retail plants, grafted fruit plants, medicinal plants and bulk supply for agriculture and landscaping.</p><p>All nursery years, plant capacity, achievements and contact details shown on this website are demonstration content only until official client information is added.</p><Link className="button button-outline" to="/shop">Shop Plants <ArrowRight size={16} /></Link></div></section><section className="about-values"><div><Sprout /><h3>Healthy Plant Supply</h3><p>Plants and saplings presented with clear variety and size information.</p></div><div><Truck /><h3>Retail and Wholesale</h3><p>Support for home gardeners and bulk plant requirements.</p></div><div><Star /><h3>Demonstration Achievements</h3><p>Sample establishment details and nursery statistics only.</p></div></section></div>;
}

function NotFound() {
  return <div className="not-found"><span className="eyebrow">A LITTLE OFF THE PATH</span><h1>We can’t find that patch.</h1><p>Maybe it’s still growing. Let’s get you back to the garden.</p><Link className="button button-dark" to="/">Back home <ArrowRight size={16} /></Link></div>;
}
