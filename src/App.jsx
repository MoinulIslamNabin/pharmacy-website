import { useState } from "react"
import Navbar from "@/components/Navbar/NavBar"

export default function App() {
  const [query, setQuery] = useState("")
  const [active, setActive] = useState("Home")

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar
        query={query}
        onQueryChange={setQuery}
        active={active}
        onNavigate={setActive}
        cartCount={0}
      />
    </div>
  )
}