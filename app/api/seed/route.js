import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import { NextResponse } from "next/server";

const sampleProducts = [
  // Laptops -> Apple MacBook
  { name: "MacBook Pro M3", description: "The most advanced chips ever built for a personal computer.", price: 1999, category: "Apple MacBook", features: ["Apple M3 Chip", "16GB Memory", "512GB SSD"], image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800" },
  { name: "MacBook Air M2", description: "Supercharged by M2. Strikingly thin design.", price: 1199, category: "Apple MacBook", features: ["Apple M2 Chip", "8GB Memory", "256GB SSD"], image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800" },
  
  // Laptops -> Gaming Laptops
  { name: "ASUS ROG Zephyrus", description: "High-performance gaming laptop with RTX 4080.", price: 2499, category: "Gaming Laptops", features: ["RTX 4080", "32GB RAM", "240Hz Display"], image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800" },
  { name: "Razer Blade 15", description: "Ultra-thin gaming laptop built for performance.", price: 2299, category: "Gaming Laptops", features: ["Intel Core i9", "RTX 4070", "144Hz OLED"], image: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=800" },

  // Audio -> Headphones
  { name: "Sony WH-1000XM5", description: "Industry-leading noise cancellation headphones.", price: 399, category: "Headphones", features: ["Active Noise Canceling", "30 Hours Battery"], image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800" },
  { name: "Bose QuietComfort 45", description: "Iconic quiet. Comfort. And sound.", price: 329, category: "Headphones", features: ["Acoustic Noise Cancelling", "24 Hours Battery"], image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800" },

  // Audio -> Earbuds
  { name: "AirPods Pro (2nd Gen)", description: "Rich audio, active noise cancellation, and adaptive transparency.", price: 249, category: "Earbuds", features: ["H2 Chip", "Personalized Spatial Audio"], image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800" },
  { name: "Samsung Galaxy Buds 2 Pro", description: "Ultimate Hi-Fi sound in your ear.", price: 229, category: "Earbuds", features: ["24-bit Hi-Fi audio", "Intelligent ANC"], image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800" },

  // Wearables -> Smart Watches
  { name: "Apple Watch Ultra 2", description: "The most rugged and capable watch ever.", price: 799, category: "Smart Watches", features: ["Titanium Case", "Precision dual-frequency GPS"], image: "https://images.unsplash.com/photo-1434493789847-2902a52dda56?w=800" },
  { name: "Garmin Fenix 7X", description: "Multisport GPS watch with solar charging.", price: 899, category: "Smart Watches", features: ["Solar Charging", "Built-in Flashlight"], image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800" },

  // Accessories -> Peripherals
  { name: "Logitech MX Master 3S", description: "An iconic mouse remastered.", price: 99, category: "Peripherals", features: ["8K DPI Tracking", "Quiet Clicks"], image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800" },
  { name: "Keychron Q1 Pro", description: "Custom wireless mechanical keyboard.", price: 199, category: "Peripherals", features: ["Wireless", "QMK/VIA Support"], image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800" }
];

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();
    
    // Clear existing
    await Product.deleteMany({});
    
    // Insert new
    await Product.insertMany(sampleProducts);
    
    return NextResponse.json({ message: "Database seeded successfully!" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
