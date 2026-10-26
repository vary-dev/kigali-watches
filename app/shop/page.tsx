import type { Metadata } from "next";
import Footer from "@/components/Footer";
import ShopHeader from "@/components/ShopHeader";
import ShopView from "@/components/ShopView";

export const metadata: Metadata = {
  title: "The Collection",
  description:
    "Armani Exchange, Apple, Google, Meta, Rolex, Omega and Patek Philippe. Browse octagonal cases, square chronographs, minimalist dials and smartwatches at KGL Watches.",
};

export default function ShopPage() {
  return (
    <>
      <main>
        <ShopHeader />
        <ShopView />
      </main>
      <Footer />
    </>
  );
}
