"use client";
import Link from 'next/link';
import { Bot, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      border: '1px solid #f0f0f0',
      boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      overflow: 'hidden',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.06)'; }}
    >
      {/* Clickable Image + Name -> goes to detail page */}
      <Link href={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <div style={{
          width: '100%',
          height: '220px',
          background: '#f8fafc',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          <img src={product.image} alt={product.name} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', transition: 'transform 0.3s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          />
        </div>
        <div style={{ padding: '1.2rem 1.5rem 0.5rem' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em', color: '#BD8574', marginBottom: '0.4rem', textTransform: 'uppercase' }}>NEXUS PREMIUM</div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.5rem', lineHeight: 1.3 }}>{product.name}</h3>
          <p style={{ color: '#64748b', fontSize: '0.85rem', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {product.description}
          </p>
          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', margin: '0.8rem 0' }}>${product.price}</div>
        </div>
      </Link>

      {/* Buttons */}
      <div style={{ padding: '0.5rem 1.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: 'auto' }}>
        <button
          onClick={() => addToCart(product)}
          style={{
            width: '100%',
            padding: '0.75rem',
            background: '#BD8574',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontWeight: 700,
            fontSize: '0.85rem',
            letterSpacing: '0.08em',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            transition: 'background 0.2s ease'
          }}
          onMouseEnter={e => e.currentTarget.style.background = '#a8705f'}
          onMouseLeave={e => e.currentTarget.style.background = '#BD8574'}
        >
          <ShoppingCart size={16} /> ADD TO CART
        </button>

        <Link href={`/product/${product._id}/chat`} style={{ width: '100%' }}>
          <button style={{
            width: '100%',
            padding: '0.75rem',
            background: 'transparent',
            color: '#0f172a',
            border: '2px solid #e2e8f0',
            borderRadius: '10px',
            fontWeight: 700,
            fontSize: '0.85rem',
            letterSpacing: '0.08em',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = '#BD8574'; e.currentTarget.style.color = '#BD8574'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = '#0f172a'; }}
          >
            <Bot size={16} /> ASK AI EXPERT
          </button>
        </Link>
      </div>
    </div>
  );
}
