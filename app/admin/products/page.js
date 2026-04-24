"use client";
import { useState, useEffect } from "react";
import { Edit, Trash2, Plus, X } from "lucide-react";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", category: "", price: "", image: "", description: "" });

  const fetchProducts = async () => {
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (error) {
      console.error("Failed to load products", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openModal = (product = null) => {
    if (product) {
      setEditingId(product._id);
      setFormData({ name: product.name, category: product.category, price: product.price, image: product.image, description: product.description || "" });
    } else {
      setEditingId(null);
      setFormData({ name: "", category: "", price: "", image: "", description: "" });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ name: "", category: "", price: "", image: "", description: "" });
    setEditingId(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const url = editingId ? `/api/products/${editingId}` : "/api/products";
    const method = editingId ? "PUT" : "POST";
    
    try {
      await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, price: Number(formData.price) })
      });
      fetchProducts();
      closeModal();
    } catch (error) {
      alert("Failed to save product");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await fetch(`/api/products/${id}`, { method: "DELETE" });
      fetchProducts();
    } catch (error) {
      alert("Failed to delete product");
    }
  };

  if (loading) return <div>Loading products...</div>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", color: "#0f172a", fontWeight: 800 }}>Products Management</h1>
        <button onClick={() => openModal()} style={{ 
          background: "#10b981", color: "white", border: "none", 
          padding: "0.8rem 1.5rem", borderRadius: "10px", 
          fontWeight: 600, display: "flex", alignItems: "center", gap: "0.5rem",
          cursor: "pointer"
        }}>
          <Plus size={18} /> Add New Product
        </button>
      </div>

      <div style={{ background: "white", borderRadius: "15px", border: "1px solid #e2e8f0", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: "#f8fafc", color: "#64748b", fontSize: "0.85rem", textTransform: "uppercase" }}>
            <tr>
              <th style={{ padding: "1.2rem", textAlign: "left", fontWeight: 700 }}>Image</th>
              <th style={{ padding: "1.2rem", textAlign: "left", fontWeight: 700 }}>Name</th>
              <th style={{ padding: "1.2rem", textAlign: "left", fontWeight: 700 }}>Category</th>
              <th style={{ padding: "1.2rem", textAlign: "left", fontWeight: 700 }}>Price</th>
              <th style={{ padding: "1.2rem", textAlign: "right", fontWeight: 700 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id} style={{ borderTop: "1px solid #e2e8f0" }}>
                <td style={{ padding: "1.2rem" }}>
                  <img src={product.image} alt={product.name} style={{ width: "50px", height: "50px", objectFit: "contain", background: "#f1f5f9", borderRadius: "8px" }} />
                </td>
                <td style={{ padding: "1.2rem", fontWeight: 600, color: "#0f172a" }}>{product.name}</td>
                <td style={{ padding: "1.2rem", color: "#475569" }}>{product.category}</td>
                <td style={{ padding: "1.2rem", fontWeight: 700 }}>${product.price}</td>
                <td style={{ padding: "1.2rem", textAlign: "right" }}>
                  <button onClick={() => openModal(product)} style={{ background: "none", border: "none", color: "#3b82f6", cursor: "pointer", marginRight: "1rem" }}><Edit size={18} /></button>
                  <button onClick={() => handleDelete(product._id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer" }}><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit */}
      {isModalOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999 }}>
          <div style={{ background: "white", padding: "2rem", borderRadius: "20px", width: "100%", maxWidth: "500px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 800 }}>{editingId ? "Edit Product" : "Add New Product"}</h2>
              <button onClick={closeModal} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <input required placeholder="Product Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #e2e8f0" }} />
              <input required placeholder="Category" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #e2e8f0" }} />
              <input required type="number" placeholder="Price" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #e2e8f0" }} />
              <input required placeholder="Image URL" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #e2e8f0" }} />
              <textarea placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} style={{ padding: "0.8rem", borderRadius: "8px", border: "1px solid #e2e8f0", minHeight: "100px" }} />
              
              <button type="submit" style={{ padding: "1rem", background: "#0f172a", color: "white", border: "none", borderRadius: "8px", fontWeight: 700, cursor: "pointer", marginTop: "1rem" }}>
                {editingId ? "Save Changes" : "Create Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
