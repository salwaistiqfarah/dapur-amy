import { useState } from "react";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { TrustStrip } from "@/components/site/TrustStrip";
import { BestSeller } from "@/components/site/BestSeller";
import { About } from "@/components/site/About";
import { Hampers } from "@/components/site/Hampers";
import { Catalog } from "@/components/site/Catalog";
import { Testimonials } from "@/components/site/Testimonials";
import { OrderForm } from "@/components/site/OrderForm";
import { Faq } from "@/components/site/Faq";
import { Outlet } from "@/components/site/Outlet";
import { Footer } from "@/components/site/Footer";

function App() {
  const [category, setCategory] = useState("Semua");

  const viewHampers = () => {
    setCategory("Hampers");
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-ink">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <BestSeller />
        <About />
        <Hampers onViewHampers={viewHampers} />
        <Catalog category={category} setCategory={setCategory} />
        <Testimonials />
        <OrderForm />
        <Faq />
        <Outlet />
      </main>
      <Footer />
      <Toaster position="top-center" />
    </div>
  );
}

export default App;
