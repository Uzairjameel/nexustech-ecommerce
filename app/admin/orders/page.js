"use client";
import { useState, useEffect } from "react";
import { CheckCircle, Clock, Search, X } from "lucide-react";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    async function fetchOrders() {
      try {
        const res = await fetch("/api/orders");
        const data = await res.json();
        setOrders(data);
      } catch (error) {
        console.error("Failed to load orders", error);
      } finally {
        setLoading(false);
      }
    }
    fetchOrders();
  }, []);

  if (loading) return <div>Loading orders...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", color: "#0f172a", fontWeight: 800 }}>Orders Management</h1>
        <div style={{ position: "relative", width: "300px" }}>
          <input type="text" placeholder="Search Order ID..." style={{ width: "100%", padding: "0.8rem 1rem 0.8rem 2.5rem", borderRadius: "10px", border: "1px solid #e2e8f0", outline: "none" }} />
          <Search size={18} style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
        </div>
      </div>

      <div style={{ background: "white", borderRadius: "15px", border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f8fafc", color: "#64748b", fontSize: "0.85rem", textTransform: "uppercase" }}>
            <tr>
              <th style={{ padding: "1.2rem", textAlign: "left", fontWeight: 700 }}>Order ID</th>
              <th style={{ padding: "1.2rem", textAlign: "left", fontWeight: 700 }}>Date</th>
              <th style={{ padding: "1.2rem", textAlign: "left", fontWeight: 700 }}>Customer</th>
              <th style={{ padding: "1.2rem", textAlign: "left", fontWeight: 700 }}>Total</th>
              <th style={{ padding: "1.2rem", textAlign: "left", fontWeight: 700 }}>Status</th>
              <th style={{ padding: "1.2rem", textAlign: "right", fontWeight: 700 }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: "1.2rem", fontFamily: "monospace", fontWeight: 600 }}>#{order._id.slice(-8).toUpperCase()}</td>
                <td style={{ padding: "1.2rem", color: "#475569" }}>{new Date(order.createdAt).toLocaleDateString()}</td>
                <td style={{ padding: "1.2rem", color: "#475569" }}>{order.customerEmail || "Guest"}</td>
                <td style={{ padding: "1.2rem", fontWeight: 700 }}>${order.totalAmount}</td>
                <td style={{ padding: "1.2rem" }}>
                  <span style={{ 
                    display: "inline-flex", alignItems: "center", gap: "0.3rem",
                    padding: "0.3rem 0.8rem", 
                    borderRadius: "50px", 
                    fontSize: "0.8rem", 
                    fontWeight: 600,
                    background: order.status === "Delivered" ? "#dcfce7" : "#fef9c3",
                    color: order.status === "Delivered" ? "#166534" : "#854d0e"
                  }}>
                    {order.status === "Delivered" ? <CheckCircle size={14} /> : <Clock size={14} />}
                    {order.status}
                  </span>
                </td>
                <td style={{ padding: "1.2rem", textAlign: "right" }}>
                  <button onClick={() => setSelectedOrder(order)} style={{ background: "none", border: "none", color: "#3b82f6", fontWeight: 600, cursor: "pointer" }}>View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999 }}>
          <div style={{ background: "white", padding: "2rem", borderRadius: "20px", width: "100%", maxWidth: "600px", maxHeight: "80vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", borderBottom: "1px solid #eee", paddingBottom: "1rem" }}>
              <div>
                <h2 style={{ fontSize: "1.5rem", fontWeight: 800 }}>Order Details</h2>
                <div style={{ color: "#64748b", fontFamily: "monospace" }}>#{selectedOrder._id.toUpperCase()}</div>
              </div>
              <button onClick={() => setSelectedOrder(null)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={24} /></button>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} style={{ display: "flex", gap: "1rem", alignItems: "center", borderBottom: "1px solid #f1f5f9", paddingBottom: "1rem" }}>
                  <img src={item.image} alt={item.name} style={{ width: "60px", height: "60px", objectFit: "contain", borderRadius: "8px", background: "#f8fafc" }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    <div style={{ color: "#64748b", fontSize: "0.9rem" }}>Qty: {item.quantity}</div>
                  </div>
                  <div style={{ fontWeight: 700 }}>${item.price * item.quantity}</div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2rem", paddingTop: "1rem", borderTop: "1px solid #eee", fontSize: "1.2rem", fontWeight: 800 }}>
              <span>Total Amount</span>
              <span>${selectedOrder.totalAmount}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
