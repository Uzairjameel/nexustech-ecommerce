"use client";
import { Instagram, Linkedin, MessageCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ 
      background: '#616751', 
      color: 'white', 
      padding: '3rem 8% 2rem 8%', // Reduced padding
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '3rem' }}>
        
        {/* 1. Newsletter & Socials */}
        <div>
          <h2 style={{ 
            fontFamily: "'Playfair Display', serif", 
            fontSize: '2.5rem', // Reduced font size
            marginBottom: '1.5rem', 
            fontWeight: 500,
            lineHeight: 1.1
          }}>
            Thrive <span style={{ fontStyle: 'italic' }}>With Us</span>
          </h2>
          <div style={{ position: 'relative', maxWidth: '300px', marginBottom: '1.5rem' }}>
            <input 
              type="email" 
              placeholder="Email" 
              style={{
                width: '100%',
                padding: '0.8rem 1.5rem',
                borderRadius: '50px',
                border: 'none',
                background: 'white',
                fontSize: '0.9rem',
                outline: 'none',
                color: '#333'
              }}
            />
            <button style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: '#616751'
            }}>
              <ArrowRight size={22} />
            </button>
          </div>
          <div style={{ display: 'flex', gap: '1.2rem', marginBottom: '2rem' }}>
            <Instagram size={22} strokeWidth={1.5} style={{ cursor: 'pointer' }} />
            <Linkedin size={22} strokeWidth={1.5} style={{ cursor: 'pointer' }} />
            <MessageCircle size={22} strokeWidth={1.5} style={{ cursor: 'pointer' }} />
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
            <Link href="#" style={{ color: 'white', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Terms & Conditions</Link>
            <Link href="#" style={{ color: 'white', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Privacy Policy</Link>
            <Link href="#" style={{ color: 'white', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Cookie Policy</Link>
          </div>
        </div>

        {/* 2. Discover */}
        <div>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '1.5rem', letterSpacing: '1px', opacity: 0.8 }}>DISCOVER</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
            <Link href="#" style={{ color: 'white', textDecoration: 'none' }}>Elevare Exclusives</Link>
            <Link href="#" style={{ color: 'white', textDecoration: 'none' }}>Featured Products</Link>
          </div>
        </div>

        {/* 3. Customer Support */}
        <div>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '1.5rem', letterSpacing: '1px', opacity: 0.8 }}>CUSTOMER SUPPORT</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
            <Link href="#" style={{ color: 'white', textDecoration: 'none' }}>Delivery & Returns</Link>
            <Link href="#" style={{ color: 'white', textDecoration: 'none' }}>Contact Us</Link>
            <Link href="#" style={{ color: 'white', textDecoration: 'none' }}>FAQs</Link>
          </div>
        </div>

        {/* 4. Explore */}
        <div>
          <h4 style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '1.5rem', letterSpacing: '1px', opacity: 0.8 }}>EXPLORE</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem' }}>
            <Link href="#" style={{ color: 'white', textDecoration: 'none' }}>Our Story</Link>
            <Link href="#" style={{ color: 'white', textDecoration: 'none' }}>Journal</Link>
            <Link href="#" style={{ color: 'white', textDecoration: 'none' }}>Press</Link>
            <Link href="#" style={{ color: 'white', textDecoration: 'none' }}>Our Brands</Link>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div style={{ 
        borderTop: '1px solid rgba(255,255,255,0.1)', 
        paddingTop: '2rem', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
      }}>
        <div style={{ fontSize: '0.75rem', opacity: 0.6 }}>
          &copy; 2026 NEXUSTECH BY WIRO | PREMIUM COMMERCE
        </div>
        <div style={{ 
          background: 'white', 
          padding: '0.4rem 1.2rem', 
          borderRadius: '6px',
          display: 'flex',
          gap: '1rem',
          alignItems: 'center'
        }}>
          <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" width="35" />
          <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" width="35" />
          <img src="https://img.icons8.com/color/48/000000/paypal.png" alt="PayPal" width="35" />
          <img src="https://img.icons8.com/color/48/000000/apple-pay.png" alt="Apple Pay" width="35" />
        </div>
      </div>
    </footer>
  );
}
