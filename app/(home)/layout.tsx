import "leaflet/dist/leaflet.css";
import React from "react";
import { CartProvider } from "@/lib/context/storefront/cart/CartProvider";

import type { Metadata } from "next";
import BottomNavigation from "../components/bottom-navigation/bottom-navigation";
import Footer from "../components/footer/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),
};

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <CartProvider>
      <div className=" flex flex-col">
        {children}
        <Footer />
        <BottomNavigation />
      </div>
    </CartProvider>
  );
};

export default HomeLayout;
