"use client";
import Link from "next/link";
import { XCircle } from "lucide-react";

export default function CancelPage() {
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
      <XCircle size={80} color="#ef4444" style={{ marginBottom: '2rem' }} />
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', marginBottom: '1rem', color: '#000' }}>Payment Cancelled</h1>
      <p style={{ color: '#64748b', marginBottom: '3rem', fontSize: '1.1rem' }}>Your transaction was cancelled. No charges were made.</p>
      <Link href="/cart" style={{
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
        Return to Cart
      </Link>
    </div>
  );
}
