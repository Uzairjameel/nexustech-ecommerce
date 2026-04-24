"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { ShoppingCart, Search, Heart, User, ChevronDown } from 'lucide-react';

export default function Navbar() {
  const { cartCount } = useCart();
  const [activeMenu, setActiveMenu] = useState(null);

  const menuData = {
    'Laptops': {
      brands: ['Apple', 'Dell', 'HP', 'ASUS', 'Lenovo', 'Razer', 'Samsung', 'Microsoft'],
      columns: [
        { title: 'By Category', items: ['Gaming Laptops', 'Business Laptops', 'Creative Series', 'Ultra-Slim'] },
        { title: 'By Brand', items: ['Apple MacBook', 'ASUS ROG', 'Dell XPS', 'HP Spectre'] },
        { title: 'Accessories', items: ['Laptop Bags', 'Chargers', 'Docking Stations', 'Cooling Pads'] },
        { title: 'Support', items: ['Compare Models', 'Warranty Info', 'Trade-in Program', 'VIEW ALL'] }
      ]
    },
    'Audio & Sound': {
      brands: ['Sony', 'Bose', 'Sennheiser', 'JBL', 'Beats', 'Marshall', 'Apple', 'Samsung'],
      columns: [
        { title: 'Headphones', items: ['Over-Ear', 'On-Ear', 'Noise Cancelling', 'Wireless'] },
        { title: 'Earbuds', items: ['True Wireless', 'Sports Earbuds', 'Pro Series'] },
        { title: 'Home Audio', items: ['Soundbars', 'Speakers', 'Home Theater Systems'] },
        { title: 'Brands', items: ['Sony', 'Bose', 'Sennheiser', 'JBL'] }
      ]
    },
    'Accessories': {
      brands: ['Logitech', 'Razer', 'Corsair', 'Keychron', 'Anker', 'Belkin', 'SanDisk', 'Samsung'],
      columns: [
        { title: 'Peripherals', items: ['Keyboards', 'Mice', 'Mousepads', 'Webcams'] },
        { title: 'Storage', items: ['External SSDs', 'USB Drives', 'Memory Cards'] },
        { title: 'Power', items: ['Cables', 'Chargers', 'Power Banks', 'Adapters'] },
        { title: 'Gaming Gear', items: ['Controllers', 'Headset Stands', 'Streaming Gear'] }
      ]
    },
    'AI Wearables': {
      brands: ['Apple', 'Samsung', 'Meta', 'Garmin', 'Ray-Ban', 'Fitbit', 'Oura', 'Whoop'],
      columns: [
        { title: 'Smart Watches', items: ['Apple Watch', 'Galaxy Watch', 'Garmin Fenix', 'Pixel Watch'] },
        { title: 'AI Eyewear', items: ['Ray-Ban Meta', 'Smart Glasses', 'AR Vizors'] },
        { title: 'Trackers', items: ['Oura Ring', 'Fitness Bands', 'Health Sensors'] },
        { title: 'Accessories', items: ['Watch Bands', 'Charging Docks', 'Screen Protectors'] }
      ]
    },
    'Our Brands': {
      brands: ['NexusCore', 'NexusSound', 'NexusVision', 'NexusGear', 'FutureTech'],
      columns: [
        { title: 'NexusCore', items: ['High-End CPUs', 'Custom Motherboards', 'Nexus GPUs'] },
        { title: 'NexusSound', items: ['Studio Monitors', 'Professional Mics', 'Audio Interfaces'] },
        { title: 'NexusVision', items: ['4K Monitors', 'Gaming Displays', 'OLED Panels'] },
        { title: 'About Us', items: ['Our Vision', 'Sustainability', 'Join the Team', 'VIEW ALL'] }
      ]
    }
  };

  return (
    <>
      {/* 1. Announcement Bar */}
      <div style={{ background: '#6B705C', height: '40px', display: 'flex', alignItems: 'center', overflow: 'hidden', fontSize: '0.7rem', fontWeight: 600, color: '#fff', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
        <div className="scrolling-text">PREMIUM PRODUCTS • DELIVERY ACROSS PAKISTAN • EXCLUSIVE AI BRANDS • SCHEDULED DELIVERY •</div>
      </div>

      {/* 2. Main Header */}
      <div style={{ padding: '1.5rem 5%', display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', alignItems: 'center', background: 'white', borderBottom: '1px solid #f1f1f1', position: 'relative', zIndex: 1100 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.8rem', fontWeight: 900, letterSpacing: '2px' }}>
          <Link href="/" style={{ color: 'black', textDecoration: 'none' }}>NEXUSTECH</Link>
        </div>
        <div style={{ position: 'relative', width: '100%', maxWidth: '600px', margin: '0 auto' }}>
          <input type="text" placeholder="Search products..." style={{ width: '100%', padding: '0.8rem 1.5rem', borderRadius: '50px', border: '1px solid #e2e8f0', background: '#f8fafc', fontSize: '0.9rem', outline: 'none' }} />
          <Search size={20} style={{ position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', justifyContent: 'flex-end' }}>
          <Link href="/orders" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#475569', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', textDecoration: 'none' }}>
            <User size={20} /> <span>Account / Orders</span>
          </Link>
          <Heart size={22} style={{ cursor: 'pointer', color: '#475569' }} />
          <Link href="/cart" style={{ color: 'white', textDecoration: 'none', background: 'black', width: '45px', height: '45px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <ShoppingCart size={20} />
            {cartCount > 0 && <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#BD8574', color: 'white', fontSize: '0.7rem', padding: '2px 6px', borderRadius: '10px' }}>{cartCount}</span>}
          </Link>
        </div>
      </div>

      {/* 3. Category Navigation with Mega Menu */}
      <div 
        style={{ position: 'relative', background: 'white', zIndex: 1000 }}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <nav style={{ padding: '1rem 5%', display: 'flex', justifyContent: 'center', gap: '3rem', borderBottom: '1px solid #eeeeee' }}>
          {['Laptops', 'Audio & Sound', 'Accessories', 'AI Wearables', 'Our Brands'].map((cat) => (
            <div 
              key={cat} 
              onMouseEnter={() => setActiveMenu(cat)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', fontWeight: 600, color: activeMenu === cat ? '#BD8574' : '#475569', cursor: 'pointer', transition: 'color 0.2s' }}
            >
              {cat} <ChevronDown size={14} />
            </div>
          ))}
        </nav>

        {/* Mega Menu Dropdown */}
        {activeMenu && menuData[activeMenu] && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            background: 'white',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
            padding: '2rem 0',
            animation: 'fadeIn 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem'
          }}>
            {/* Brands Carousel Section */}
            <div style={{ padding: '0 10%', borderBottom: '1px solid #f5f5f5', paddingBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#aaa', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '1px' }}>Trending Brands</div>
              <div style={{ display: 'flex', gap: '3rem', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                <div className="brand-scroll" style={{ display: 'flex', gap: '4rem' }}>
                  {menuData[activeMenu].brands.map((b, i) => (
                    <span key={i} style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ccc', letterSpacing: '-1px' }}>{b}</span>
                  ))}
                  {menuData[activeMenu].brands.map((b, i) => (
                    <span key={i + 'd'} style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ccc', letterSpacing: '-1px' }}>{b}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links Columns Section */}
            <div style={{ padding: '0 10% 2rem 10%', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
              {menuData[activeMenu].columns.map((col, idx) => (
                <div key={idx}>
                  <h4 style={{ fontSize: '0.8rem', fontWeight: 700, color: '#888', textTransform: 'uppercase', marginBottom: '1.5rem', letterSpacing: '1px' }}>
                    {col.title}
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {col.items.map(item => {
                      const slug = item.toLowerCase().replace(/ /g, '-');
                      const linkHref = item === 'VIEW ALL' ? '/category/all' : `/category/${slug}`;
                      return (
                        <Link key={item} href={linkHref} style={{ fontSize: '0.9rem', color: item === 'VIEW ALL' ? '#BD8574' : '#475569', textDecoration: 'none', fontWeight: item === 'VIEW ALL' ? 700 : 400 }}>
                          {item}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes brandScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .brand-scroll {
          animation: brandScroll 20s linear infinite;
        }
      `}</style>
    </>
  );
}
