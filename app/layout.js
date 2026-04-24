import './globals.css'
import { Inter } from 'next/font/google'
import { CartProvider } from "@/context/CartContext";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'NexusTech | Premium AI E-commerce',
  description: 'Experience the future of shopping with AI-guided product experts.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <ClientLayoutWrapper>
            {children}
          </ClientLayoutWrapper>
        </CartProvider>
      </body>
    </html>
  )
}
