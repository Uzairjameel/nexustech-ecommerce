"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, ArrowRight, Star } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    async function fetchProducts() {
      const res = await fetch('/api/products');
      const data = await res.json();
      setProducts(data);
    }
    fetchProducts();
  }, []);

  return (
    <div style={{ background: 'white' }}>
      
      {/* 1. Luxury Hero Section */}
      <section style={{ 
        height: '80vh',
        background: '#F9F7F5', // Soft Warm Background
        display: 'flex',
        alignItems: 'center',
        padding: '0 10%',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '600px', zIndex: 1 }}>
          <span style={{ 
            fontSize: '0.8rem', 
            fontWeight: 700, 
            letterSpacing: '2px', 
            textTransform: 'uppercase',
            color: '#BD8574',
            marginBottom: '1rem',
            display: 'block'
          }}>
            NexusTech Premium
          </span>
          <h1 style={{ 
            fontFamily: "'Playfair Display', serif",
            fontSize: '4.5rem',
            lineHeight: 1.1,
            color: '#000',
            marginBottom: '2rem'
          }}>
            Elegance <span className="italic" style={{ fontWeight: 400, color: '#BD8574' }}>defined</span> by <br /> Intelligence.
          </h1>
          <p style={{ 
            fontSize: '1.1rem', 
            color: '#555', 
            lineHeight: 1.6, 
            marginBottom: '3rem',
            fontWeight: 400
          }}>
            Explore our curated selection of high-end hardware, optimized and guided by advanced Gemini AI experts.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="pill-button pill-button-primary" onClick={() => window.scrollTo({top: 800, behavior: 'smooth'})}>
              Shop Collection
            </button>
            <button className="pill-button pill-button-outline">
              Our Vision
            </button>
          </div>
        </div>
        
        {/* Floating Abstract Element */}
        <div style={{
          position: 'absolute',
          right: '5%',
          width: '500px',
          height: '600px',
          background: 'url("https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?q=80&w=2000&auto=format&fit=crop") center/cover',
          borderRadius: '300px 300px 20px 20px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}></div>
      </section>

      {/* 2. Featured Collection Grid */}
      <section id="shop" style={{ padding: '8rem 10%' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: '3rem', 
            marginBottom: '1rem' 
          }}>Featured <span className="italic">Collection</span></h2>
          <div style={{ width: '40px', height: '2px', background: '#BD8574', margin: '0 auto' }}></div>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
          columnGap: '2rem',
          rowGap: '4rem'
        }}>
          {products.map((product) => (
            <div key={product._id} className="product-card" style={{ cursor: 'pointer' }}>
              <Link href={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'black' }}>
                <div style={{ 
                  borderRadius: '16px', 
                  overflow: 'hidden', 
                  background: '#f8f8f8', 
                  marginBottom: '1rem',
                  height: '300px'
                }}>
                  <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1.5px', color: '#888', textTransform: 'uppercase' }}>Nexus Premium</span>
                  <h3 style={{ 
                    fontFamily: "'Playfair Display', serif", 
                    fontSize: '1.4rem', 
                    margin: '0.4rem 0 0.8rem 0' 
                  }}>{product.name}</h3>
                  <div style={{ fontSize: '1.1rem', fontWeight: 500, marginBottom: '1.2rem' }}>${product.price}</div>
                </div>
              </Link>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignItems: 'center' }}>
                <button 
                  className="pill-button pill-button-primary" 
                  onClick={() => addToCart(product)}
                  style={{ width: '90%', fontSize: '0.7rem', padding: '0.7rem' }}
                >
                  ADD TO CART
                </button>
                <Link href={`/product/${product._id}/chat`} className="pill-button pill-button-outline" style={{ 
                  width: '90%', 
                  fontSize: '0.7rem', 
                  padding: '0.7rem',
                  textAlign: 'center',
                  textDecoration: 'none'
                }}>
                  ASK AI EXPERT
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. AI Highlight Section (Clean) */}
      <section style={{ padding: '8rem 10%', background: '#F9F7F5' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop" 
              style={{ width: '100%', borderRadius: '20px' }} 
            />
          </div>
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.8rem', marginBottom: '2rem' }}>
              Intelligent Shopping, <br /> <span className="italic">Simplified</span>.
            </h2>
            <p style={{ color: '#555', lineHeight: 1.8, marginBottom: '2rem' }}>
              Unlike traditional marketplaces, NexusTech provides a dedicated Gemini AI expert for every product in our collection. From technical specs to real-world usage, get all your answers instantly.
            </p>
            <Link href="/about" style={{ color: 'black', fontWeight: 700, textDecoration: 'underline', fontSize: '0.9rem' }}>
              LEARN MORE ABOUT OUR AI
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
