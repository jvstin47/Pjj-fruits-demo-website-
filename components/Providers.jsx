"use client";
import SmoothScrollProvider from "./SmoothScrollProvider";
import { CartProvider } from "../context/CartContext";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "./CartDrawer";

export default function Providers({ children }) {
  return (
    <CartProvider>
      <SmoothScrollProvider>
        <Header />
        <CartDrawer />
        <main>{children}</main>
        <Footer />
      </SmoothScrollProvider>
    </CartProvider>
  );
}
