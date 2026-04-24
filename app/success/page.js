"use client";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";

export default function SuccessPage() {
  const { clearCart } = useCart();

  // Clear cart when payment is successful
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#fcfcfc',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <CheckCircle size={80} color="#616751" style={{ marginBottom: '2rem' }} />
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', marginBottom: '1rem', color: '#000' }}>Payment Successful</h1>
      <p style={{ color: '#64748b', marginBottom: '3rem', fontSize: '1.1rem' }}>Thank you for your purchase. Your luxury items will be shipped soon.</p>
      <Link href="/" style={{
        padding: '1rem 2.5rem',
        background: '#000',
        borderRadius: '50px',
        color: 'white',
        textDecoration: 'none',
        fontWeight: 700,
        letterSpacing: '1px',
        textTransform: 'uppercase',
        fontSize: '0.85rem'
      }}>
        Return to Home
      </Link>
    </div>
  );
}
