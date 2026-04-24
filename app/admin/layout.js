"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, LogOut } from "lucide-react";

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/admin" },
    { name: "Products", icon: <Package size={20} />, path: "/admin/products" },
    { name: "Orders", icon: <ShoppingCart size={20} />, path: "/admin/orders" },
    { name: "Customers", icon: <Users size={20} />, path: "/admin/customers" },
    { name: "Settings", icon: <Settings size={20} />, path: "/admin/settings" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      
      {/* Sidebar */}
      <aside style={{ width: "260px", background: "#0f172a", color: "white", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "2rem", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", letterSpacing: "1px", margin: 0 }}>NEXUS<span style={{ color: "#22c55e" }}>ADMIN</span></h2>
        </div>
        
        <nav style={{ flex: 1, padding: "1.5rem 1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {menuItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link key={item.name} href={item.path} style={{
                display: "flex", alignItems: "center", gap: "1rem",
                padding: "1rem 1.2rem",
                borderRadius: "12px",
                color: isActive ? "white" : "#94a3b8",
                background: isActive ? "rgba(255,255,255,0.1)" : "transparent",
                textDecoration: "none",
                fontWeight: isActive ? 600 : 400,
                transition: "all 0.2s"
              }}>
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div style={{ padding: "1.5rem 1rem", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <Link href="/" style={{
            display: "flex", alignItems: "center", gap: "1rem",
            padding: "1rem 1.2rem",
            color: "#ef4444",
            textDecoration: "none",
            fontWeight: 600
          }}>
            <LogOut size={20} />
            Exit Admin
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main style={{ flex: 1, padding: "2rem", overflowY: "auto", height: "100vh" }}>
        {children}
      </main>
      
    </div>
  );
}
