"use client";
import { useState, useEffect } from "react";
import { DollarSign, ShoppingBag, Package } from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, products: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // In a real app, this would be an API call to get stats.
    // For now, we will fetch orders and calculate revenue locally.
    async function fetchStats() {
      try {
        const [ordersRes, productsRes] = await Promise.all([
          fetch("/api/orders"),
          fetch("/api/products")
        ]);
        
        const orders = await ordersRes.json();
        const products = await productsRes.json();
        
        const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);
        
        setStats({
          revenue: totalRevenue,
          orders: orders.length,
          products: products.length
        });
      } catch (error) {
        console.error("Failed to load stats", error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchStats();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div>
      <h1 style={{ fontSize: "2rem", color: "#0f172a", marginBottom: "2rem", fontWeight: 800 }}>Dashboard Overview</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2rem" }}>
        
        {/* Revenue Card */}
        <div style={{ background: "white", padding: "2rem", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ padding: "1rem", background: "#ecfdf5", color: "#10b981", borderRadius: "15px" }}>
              <DollarSign size={24} />
            </div>
            <div>
              <div style={{ color: "#64748b", fontSize: "0.9rem", fontWeight: 600 }}>Total Revenue</div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "#0f172a" }}>${stats.revenue.toLocaleString()}</div>
            </div>
          </div>
        </div>

        {/* Orders Card */}
        <div style={{ background: "white", padding: "2rem", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ padding: "1rem", background: "#eff6ff", color: "#3b82f6", borderRadius: "15px" }}>
              <ShoppingBag size={24} />
            </div>
            <div>
              <div style={{ color: "#64748b", fontSize: "0.9rem", fontWeight: 600 }}>Total Orders</div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "#0f172a" }}>{stats.orders}</div>
            </div>
          </div>
        </div>

        {/* Products Card */}
        <div style={{ background: "white", padding: "2rem", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <div style={{ padding: "1rem", background: "#fef2f2", color: "#ef4444", borderRadius: "15px" }}>
              <Package size={24} />
            </div>
            <div>
              <div style={{ color: "#64748b", fontSize: "0.9rem", fontWeight: 600 }}>Active Products</div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "#0f172a" }}>{stats.products}</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
