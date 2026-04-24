"use client";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ClientLayoutWrapper({ children }) {
  const pathname = usePathname();
  const isAdminPath = pathname?.startsWith("/admin");

  return (
    <>
      {!isAdminPath && <Navbar />}
      <main style={{ marginTop: '0' }}>
        {children}
      </main>
      {!isAdminPath && <Footer />}
    </>
  );
}
