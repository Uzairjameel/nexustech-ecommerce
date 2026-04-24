"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Loader2 } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";

// Make sure to call loadStripe outside of a component’s render to avoid recreating the Stripe object on every render.
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "pk_test_mock");

export default function CartPage() {
  const { cart, cartTotal, removeFromCart, updateQuantity } = useCart();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart }),
      });
      
      const data = await response.json();
      
      if (data.url) {
        window.location.href = data.url; // Redirect to Stripe
      } else {
        alert(data.error || "Something went wrong during checkout.");
      }
    } catch (error) {
      console.error(error);
      alert("Checkout failed. Please try again.");
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#fcfcfc',
        padding: '2rem'
      }}>
        <ShoppingBag size={80} style={{ marginBottom: '2rem', color: '#e2e8f0' }} />
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', marginBottom: '1rem', color: '#000' }}>Your Bag is Empty</h1>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>Looks like you haven't added any luxury items yet.</p>
        <Link href="/" style={{
          padding: '1rem 2.5rem',
          background: '#616751',
          borderRadius: '50px',
          color: 'white',
          textDecoration: 'none',
          fontWeight: 600,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          fontSize: '0.85rem'
        }}>
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div style={{ background: '#fcfcfc', minHeight: '100vh', paddingBottom: '5rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '4rem 2rem' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
          <Link href="/" style={{ color: '#888', display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', fontSize: '0.8rem', fontWeight: 700 }}>
            <ArrowLeft size={16} /> BACK TO SHOP
          </Link>
        </div>
        
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', fontWeight: 400, color: '#000', marginBottom: '3rem' }}>Shopping Bag</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '4rem', alignItems: 'start' }}>
          
          {/* Left: Cart Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {cart.map((item) => (
              <div key={item._id} style={{
                display: 'flex',
                gap: '2rem',
                paddingBottom: '2rem',
                borderBottom: '1px solid #eeeeee',
                alignItems: 'center'
              }}>
                <div style={{ background: '#fafafa', borderRadius: '16px', padding: '1rem', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={item.image} alt={item.name} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                </div>
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#000', marginBottom: '0.5rem' }}>{item.name}</h3>
                  <p style={{ color: '#BD8574', fontWeight: 700, fontSize: '1.2rem' }}>${item.price}</p>
                </div>
                
                {/* Quantity Controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid #e2e8f0', padding: '0.5rem 1rem', borderRadius: '50px' }}>
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)} style={{ background: 'none', border: 'none', color: '#000', cursor: 'pointer' }}><Minus size={16} /></button>
                  <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center', color: '#000' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} style={{ background: 'none', border: 'none', color: '#000', cursor: 'pointer' }}><Plus size={16} /></button>
                </div>

                <button onClick={() => removeFromCart(item._id)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '0.5rem', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = '#ef4444'} onMouseOut={(e) => e.currentTarget.style.color = '#94a3b8'}>
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>

          {/* Right: Order Summary */}
          <div style={{
            padding: '2.5rem',
            background: 'white',
            borderRadius: '24px',
            border: '1px solid #eeeeee',
            boxShadow: '0 10px 40px rgba(0,0,0,0.03)',
            position: 'sticky',
            top: '40px'
          }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', color: '#000', marginBottom: '2rem' }}>Order Summary</h2>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#64748b', fontSize: '1.05rem' }}>
              <span>Subtotal</span>
              <span style={{ color: '#000', fontWeight: 600 }}>${cartTotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', color: '#64748b', fontSize: '1.05rem' }}>
              <span>Shipping</span>
              <span style={{ color: '#616751', fontWeight: 700 }}>Complimentary</span>
            </div>
            
            <div style={{ borderTop: '1px solid #eeeeee', paddingTop: '1.5rem', marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.5rem', color: '#000' }}>
              <span>Total</span>
              <span>${cartTotal}</span>
            </div>
            
            <button 
              onClick={handleCheckout}
              disabled={isCheckingOut}
              style={{
              width: '100%',
              padding: '1.25rem',
              background: isCheckingOut ? '#94a3b8' : '#000',
              border: 'none',
              borderRadius: '50px',
              color: 'white',
              fontWeight: 700,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              fontSize: '0.85rem',
              cursor: isCheckingOut ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'background 0.3s'
            }}>
              {isCheckingOut ? <><Loader2 className="animate-spin" size={18} /> Processing...</> : 'Secure Checkout'}
            </button>

            <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.75rem', color: '#94a3b8', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
               Powered by <span style={{ fontWeight: 800, color: '#6366f1' }}>stripe</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
