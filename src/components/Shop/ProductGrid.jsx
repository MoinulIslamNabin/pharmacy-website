import { useState } from "react"
import ProductCard from "./ProductCard"
import AlternativesDialog from "./AlternativesDialog"

export default function ProductGrid({ medicines, allMedicines, title, onAdd }) {
  const [unavailable, setUnavailable] = useState(null)

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
          {title}
        </h2>
        <small className="text-muted-foreground">{medicines.length} results</small>
      </div>

      {medicines.length === 0 ? (
        <p className="text-muted-foreground">No medicine found. Try the generic name or reset the filters.</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4">
          {medicines.map((m) => (
            <ProductCard key={m.id} medicine={m} onAdd={onAdd} onSeeAlternatives={setUnavailable} />
          ))}
        </div>
      )}

      <AlternativesDialog
        medicine={unavailable}
        all={allMedicines}
        onClose={() => setUnavailable(null)}
        onAdd={onAdd}
      />
    </div>
  )
}