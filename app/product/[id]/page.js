"use client";
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { ArrowLeft, ShoppingCart, Bot, Check, Star } from 'lucide-react';
import Link from 'next/link';

export default function ProductPage({ params }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products/${params.id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [params.id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', fontSize: '1.2rem', color: '#64748b' }}>
      Loading product details...
    </div>
  );

  if (!product || product.error) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh', fontSize: '1.2rem', color: '#64748b' }}>
      Product not found.
    </div>
  );

  return (
    <div style={{ background: '#fafafa', minHeight: '100vh', padding: '2rem 5%' }}>

      {/* Back Link */}
      <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#64748b', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Back to Store
      </Link>

      {/* Main Product Card */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        background: 'white',
        borderRadius: '28px',
        padding: '3rem',
        border: '1px solid #eee',
        boxShadow: '0 8px 40px rgba(0,0,0,0.06)',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>

        {/* Left: Image */}
        <div style={{
          background: '#f8fafc',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '3rem',
          minHeight: '400px'
        }}>
          <img src={product.image} alt={product.name} style={{ maxWidth: '100%', maxHeight: '350px', objectFit: 'contain' }} />
        </div>

        {/* Right: Details */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.5rem' }}>

          {/* Category Badge + Stars */}
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <span style={{ background: '#fdf2ee', color: '#BD8574', padding: '0.3rem 0.9rem', borderRadius: '50px', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em' }}>
              {product.category?.toUpperCase()}
            </span>
            <span style={{ display: 'flex', gap: '2px' }}>
              {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="#f59e0b" color="#f59e0b" />)}
            </span>
          </div>

          {/* Name */}
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, color: '#0f172a', lineHeight: 1.2, margin: 0 }}>
            {product.name}
          </h1>

          {/* Price */}
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0f172a' }}>
            ${product.price}
            <span style={{ fontSize: '1rem', fontWeight: 400, color: '#94a3b8', marginLeft: '0.5rem' }}>USD</span>
          </div>

          {/* Description */}
          <p style={{ color: '#475569', lineHeight: 1.8, fontSize: '1.05rem', margin: 0 }}>
            {product.description}
          </p>

          {/* Features List */}
          {product.features && product.features.length > 0 && (
            <div>
              <h3 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.8rem' }}>Key Features</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {product.features.map((feature, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                    <div style={{ width: '22px', height: '22px', background: '#fdf2ee', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Check size={13} color="#BD8574" strokeWidth={3} />
                    </div>
                    <span style={{ color: '#334155', fontSize: '0.95rem' }}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={handleAddToCart}
              style={{
                flex: 1,
                minWidth: '180px',
                padding: '1rem 1.5rem',
                background: added ? '#10b981' : '#0f172a',
                color: 'white',
                border: 'none',
                borderRadius: '14px',
                fontWeight: 700,
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                transition: 'background 0.3s ease'
              }}
            >
              {added ? <><Check size={18} /> Added!</> : <><ShoppingCart size={18} /> Add to Cart</>}
            </button>

            <Link href={`/product/${params.id}/chat`} style={{ flex: 1, minWidth: '180px', textDecoration: 'none' }}>
              <button
                style={{
                  width: '100%',
                  padding: '1rem 1.5rem',
                  background: 'transparent',
                  color: '#0f172a',
                  border: '2px solid #e2e8f0',
                  borderRadius: '14px',
                  fontWeight: 700,
                  fontSize: '1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#BD8574'; e.currentTarget.style.color = '#BD8574'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#0f172a'; }}
              >
                <Bot size={18} /> Ask AI Expert
              </button>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
