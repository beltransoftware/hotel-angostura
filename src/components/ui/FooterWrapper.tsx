"use client";

import { usePathname } from "next/navigation";
import Footer from "./Footer";
import RestaurantFooter from "./RestaurantFooter";

export default function FooterWrapper() {
  const pathname = usePathname();
  
  if (pathname === "/restaurante") {
    return <RestaurantFooter />;
  }
  
  return <Footer />;
}
