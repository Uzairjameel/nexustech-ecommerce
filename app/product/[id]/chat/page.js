"use client";
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import ChatInterface from '@/components/ChatInterface';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function ProductChatPage({ params }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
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

  if (loading) return <div style={{ textAlign: 'center', padding: '10rem', fontFamily: 'serif' }}>Refining Details...</div>;
  if (!product || product.error) return <div style={{ textAlign: 'center', padding: '10rem', fontFamily: 'serif' }}>Product not found</div>;

  return (
    <div style={{ 
      background: '#fcfcfc', 
      minHeight: 'calc(100vh - 80px)',
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem 1rem'
    }}>
      
      {/* PROFESSIONAL STABLE CARD */}
      <div style={{
        width: '100%',
        maxWidth: '440px',
        height: '750px', 
        background: 'white',
        borderRadius: '24px',
        border: '1px solid #eeeeee',
        boxShadow: '0 10px 40px rgba(0,0,0,0.04)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        
        {/* Header Section (Always Visible) */}
        <div style={{ background: '#fafafa', borderBottom: '1px solid #f0f0f0', flexShrink: 0 }}>
          <div style={{ padding: '1rem 1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Link href={`/product/${params.id}`} style={{ color: '#888', fontSize: '0.75rem', fontWeight: 700, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <ArrowLeft size={16} /> BACK
            </Link>
            <button 
              onClick={() => addToCart(product)}
              style={{
                background: '#000',
                color: 'white',
                border: 'none',
                padding: '0.4rem 0.9rem',
                borderRadius: '50px',
                fontSize: '0.7rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}>
              <ShoppingCart size={14} /> ADD
            </button>
          </div>

          <div style={{ padding: '0 1rem 1.2rem 1rem', textAlign: 'center' }}>
            <div style={{ height: '110px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <img 
                src={product.image} 
                alt={product.name}
                style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }}
              />
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', color: '#000', margin: 0 }}>{product.name}</h2>
            <div style={{ color: '#BD8574', fontWeight: 700, fontSize: '0.9rem' }}>${product.price}</div>
          </div>
        </div>

        {/* Chat Section (Scrolls internally) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <ChatInterface productId={product._id} productName={product.name} />
        </div>

      </div>
    </div>
  );
}
