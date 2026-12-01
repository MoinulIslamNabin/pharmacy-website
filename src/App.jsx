import { useState } from "react";
import { toast } from "sonner";
import Navbar from "@/components/NavBar/NavBar"; // keep the path that works for you
import Hero from "@/components/Hero/Hero";
import TrustStrip from "@/components/Hero/TrustStrip";
import ProductGrid from "@/components/Shop/ProductGrid";
import FilterSidebar from "@/components/Shop/FilterSidebar";
import CartDrawer from "@/components/Cart/CartDrawer";
import Footer from "@/components/Footer/Footer";
import { Toaster } from "@/components/ui/sonner";
import MEDICINES from "@/data/medicine.json"; // keep your exact file name

const DEFAULT_FILTERS = {
  type: "all",
  inStock: false,
  company: "All",
  sort: "name",
};

export default function App() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("Home");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const addToCart = (m) => {
    setCart((c) => ({ ...c, [m.id]: (c[m.id] || 0) + 1 }));
    toast.success(`${m.brand} added to cart`);
  };
  const changeQty = (id, delta) =>
    setCart((c) => {
      const qty = (c[id] || 0) + delta;
      const next = { ...c };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });

  const removeItem = (id) =>
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });

  const cartItems = MEDICINES.filter((m) => cart[m.id]).map((m) => ({
    ...m,
    qty: cart[m.id],
  }));

  const placeOrder = () => {
    setCart({});
    setCartOpen(false);
    toast.success("Order placed! A pharmacist will confirm it shortly.");
  };

  // Sidebar data
  const showAll = active === "Home" || active === "All medicines";
  const categoryNames = [...new Set(MEDICINES.map((m) => m.category))];
  const categories = [
    { name: "All", count: MEDICINES.length },
    ...categoryNames.map((n) => ({
      name: n,
      count: MEDICINES.filter((m) => m.category === n).length,
    })),
  ];
  const companies = ["All", ...new Set(MEDICINES.map((m) => m.company))];

  // Apply search + category + filters + sort
  const q = query.trim().toLowerCase();
  const visible = MEDICINES.filter(
    (m) =>
      (showAll || m.category === active) &&
      (!q ||
        `${m.brand} ${m.generic} ${m.company}`.toLowerCase().includes(q)) &&
      (filters.type === "all" || (filters.type === "rx") === m.rx) &&
      (!filters.inStock || m.stock > 0) &&
      (filters.company === "All" || m.company === filters.company),
  ).sort((a, b) =>
    filters.sort === "low"
      ? a.price - b.price
      : filters.sort === "high"
        ? b.price - a.price
        : a.brand.localeCompare(b.brand),
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        query={query}
        onQueryChange={setQuery}
        active={active}
        onNavigate={setActive}
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
      />
      <Hero
        onShop={() =>
          document
            .getElementById("shop")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        onUploadRx={() => setCartOpen(true)}
      />
      <TrustStrip />

      <section
        id="shop"
        className="mx-auto my-8 grid max-w-[1200px] items-start gap-6 px-4 md:px-6 lg:grid-cols-[248px_1fr]"
      >
        <FilterSidebar
          categories={categories}
          activeCategory={showAll ? "All" : active}
          onCategory={(name) =>
            setActive(name === "All" ? "All medicines" : name)
          }
          companies={companies}
          filters={filters}
          onChange={(patch) => setFilters((f) => ({ ...f, ...patch }))}
          onReset={() => {
            setFilters(DEFAULT_FILTERS);
            setActive("All medicines");
            setQuery("");
          }}
        />
        <ProductGrid
          medicines={visible}
          allMedicines={MEDICINES}
          title={showAll ? "All medicines" : active}
          onAdd={addToCart}
        />
      </section>
      <Footer onNavigate={setActive} />
      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cartItems}
        onChangeQty={changeQty}
        onRemove={removeItem}
        onPlaceOrder={placeOrder}
      />

      <Toaster richColors position="bottom-right" />
    </div>
  );
}
