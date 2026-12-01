import { useState } from "react";
import Navbar from "@/components/Navbar/NavBar";
import Hero from "@/components/Hero/Hero";
import TrustStrip from "@/components/Hero/TrustStrip";

export default function App() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("Home");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        query={query}
        onQueryChange={setQuery}
        active={active}
        onNavigate={setActive}
        cartCount={0}
      />
      <Hero
        onShop={() =>
          document
            .getElementById("shop")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        onUploadRx={() => {}}
      />
      <TrustStrip />
      <div id="shop" />
    </div>
  );
}
