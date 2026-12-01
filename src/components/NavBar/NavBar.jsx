import { useState } from "react"
import { Menu, Search, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

const CATEGORIES = ["Home", "All medicines", "Pain & Fever", "Gastric", "Antibiotics", "Diabetes"]

function Logo({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-xl font-extrabold text-primary"
      style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
    >
      <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground">+</span>
      OpenPharm
    </button>
  )
}

export default function Navbar({
  cartCount = 0,
  query = "",
  onQueryChange = () => {},
  active = "Home",
  onNavigate = () => {},
  onCartClick = () => {},
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const go = (c) => {
    onNavigate(c)
    setMenuOpen(false)
  }

  return (
    <>
      {/* Info bar */}
      <div className="bg-primary text-primary-foreground text-sm">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-x-4 px-4 py-2 md:px-6">
          <span>Free delivery on orders above ৳500</span>
          <span className="hidden sm:inline">Hotline: 16000 · Open 8am – 11pm</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-card">
        {/* Main row */}
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-3 px-4 py-3 md:gap-6 md:px-6 md:py-4">
          {/* Hamburger (mobile only) */}
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl md:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Button>

          <Logo onClick={() => go("Home")} />

          {/* Search: own row on mobile */}
          <div className="relative order-3 w-full md:order-none md:max-w-xl md:flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search medicine or generic name"
              className="h-10 rounded-xl bg-background pl-9"
            />
          </div>

          <Button variant="outline" className="ml-auto rounded-xl" onClick={onCartClick}>
            <ShoppingCart className="size-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="rounded-full bg-destructive px-2 text-xs text-white">{cartCount}</span>
          </Button>
        </div>

        {/* Category bar (desktop only) */}
        <nav className="hidden border-t border-border md:block">
          <ul className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-6">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <button
                  onClick={() => go(c)}
                  className={`whitespace-nowrap border-b-2 px-4 py-2 text-sm font-medium transition-colors hover:text-primary ${
                    active === c
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground"
                  }`}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Mobile sidebar */}
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <SheetHeader className="border-b border-border p-4">
            <SheetTitle className="text-left">
              <Logo onClick={() => go("Home")} />
            </SheetTitle>
          </SheetHeader>
          <ul className="flex flex-col gap-1 p-3">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <button
                  onClick={() => go(c)}
                  className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                    active === c
                      ? "bg-secondary text-primary"
                      : "text-foreground hover:bg-secondary"
                  }`}
                >
                  {c}
                </button>
              </li>
            ))}
          </ul>
        </SheetContent>
      </Sheet>
    </>
  )
}