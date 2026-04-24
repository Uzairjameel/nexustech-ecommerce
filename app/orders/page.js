"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Package, Clock, CheckCircle } from "lucide-react";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await fetch("/api/orders");
        const data = await res.json();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  if (loading) {
    return <div style={{ textAlign: "center", padding: "10rem", fontFamily: "serif" }}>Loading your orders...</div>;
  }

  return (
    <div style={{ background: "#fcfcfc", minHeight: "100vh", paddingBottom: "5rem" }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "4rem 2rem" }}>
        
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem" }}>
          <Link href="/" style={{ color: "#888", display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none", fontSize: "0.8rem", fontWeight: 700 }}>
            <ArrowLeft size={16} /> BACK TO SHOP
          </Link>
        </div>

        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "3rem", fontWeight: 400, color: "#000", marginBottom: "3rem" }}>
          Order History
        </h1>

        {orders.length === 0 ? (
          <div style={{ textAlign: "center", padding: "4rem", background: "white", borderRadius: "24px", border: "1px solid #eee" }}>
            <Package size={60} color="#e2e8f0" style={{ marginBottom: "1rem" }} />
            <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>No orders yet</h2>
            <p style={{ color: "#64748b", marginBottom: "2rem" }}>You haven't placed any orders. Start shopping to see them here.</p>
            <Link href="/" style={{ padding: "0.8rem 2rem", background: "#000", color: "white", borderRadius: "50px", textDecoration: "none", fontWeight: 600 }}>
              Start Shopping
            </Link>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            {orders.map((order) => (
              <div key={order._id} style={{ 
                background: "white", 
                borderRadius: "24px", 
                border: "1px solid #eeeeee", 
                padding: "2rem",
                boxShadow: "0 10px 40px rgba(0,0,0,0.02)"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f0f0f0", paddingBottom: "1.5rem", marginBottom: "1.5rem" }}>
                  <div>
                    <div style={{ fontSize: "0.8rem", color: "#888", fontWeight: 700, letterSpacing: "1px", marginBottom: "0.3rem" }}>ORDER ID</div>
                    <div style={{ fontFamily: "monospace", fontSize: "1rem", color: "#000" }}>#{order._id.slice(-8).toUpperCase()}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: order.status === "Delivered" ? "#22c55e" : "#eab308", fontWeight: 700, fontSize: "0.9rem", marginBottom: "0.3rem" }}>
                      {order.status === "Delivered" ? <CheckCircle size={16} /> : <Clock size={16} />} 
                      {order.status.toUpperCase()}
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "#64748b" }}>
                      {new Date(order.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  {order.items.map((item, index) => (
                    <div key={index} style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                      <div style={{ background: "#fafafa", borderRadius: "12px", width: "80px", height: "80px", display: "flex", alignItems: "center", justifyContent: "center", padding: "0.5rem" }}>
                        <img src={item.image} alt={item.name} style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }} />
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: "1.1rem", color: "#000", marginBottom: "0.2rem" }}>{item.name}</h4>
                        <p style={{ color: "#64748b", fontSize: "0.9rem" }}>Qty: {item.quantity}</p>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "#BD8574" }}>
                        ${item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "2rem", paddingTop: "1.5rem", borderTop: "1px solid #f0f0f0" }}>
                  <div style={{ color: "#64748b", fontWeight: 600 }}>Total Amount</div>
                  <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#000" }}>${order.totalAmount}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
