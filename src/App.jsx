import { useState } from "react"
import { toast } from "sonner"
import Navbar from "@/components/Navbar/NavBar" // keep whatever path works for you
import Hero from "@/components/Hero/Hero"
import TrustStrip from "@/components/Hero/TrustStrip"
import ProductGrid from "@/components/Shop/ProductGrid"
import { Toaster } from "@/components/ui/sonner"
import MEDICINES from "@/data/medicine.json"

export default function App() {
  const [query, setQuery] = useState("")
  const [active, setActive] = useState("Home")
  const [cart, setCart] = useState({})

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0)

  const addToCart = (m) => {
    setCart((c) => ({ ...c, [m.id]: (c[m.id] || 0) + 1 }))
    toast.success(`${m.brand} added to cart`)
  }

  const q = query.trim().toLowerCase()
  const showAll = active === "Home" || active === "All medicines"
  const visible = MEDICINES.filter(
    (m) =>
      (showAll || m.category === active) &&
      (!q || `${m.brand} ${m.generic} ${m.company}`.toLowerCase().includes(q))
  )

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        query={query}
        onQueryChange={setQuery}
        active={active}
        onNavigate={setActive}
        cartCount={cartCount}
        onCartClick={() => toast("Cart drawer coming next")}
      />
      <Hero
        onShop={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
        onUploadRx={() => toast("Upload happens in the cart")}
      />
      <TrustStrip />
      <ProductGrid
        medicines={visible}
        allMedicines={MEDICINES}
        title={showAll ? "All medicines" : active}
        onAdd={addToCart}
      />
      <Toaster richColors position="bottom-right" />
    </div>
  )
}