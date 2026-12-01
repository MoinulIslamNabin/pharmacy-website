import { useState } from "react"
import { SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

const heading = "mb-2 text-[13px] font-semibold uppercase tracking-wider text-muted-foreground"

export default function FilterSidebar({
  categories,       // [{ name: "Gastric", count: 3 }, ...] (first one is "All")
  activeCategory,   // "All" or a category name
  onCategory,
  companies,        // ["All", "Square", ...]
  filters,          // { type, inStock, company, sort }
  onChange,         // (partialFilters) => void
  onReset,
}) {
  const [open, setOpen] = useState(false)

  return (
    <div>
      {/* Mobile toggle */}
      <Button
        variant="secondary"
        className="mb-4 rounded-xl lg:hidden"
        onClick={() => setOpen((o) => !o)}
      >
        <SlidersHorizontal className="size-4" /> Filters
      </Button>

      <aside
        className={`${open ? "block" : "hidden"} rounded-2xl border border-border bg-card p-6 shadow-sm lg:sticky lg:top-40 lg:block`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
            Filters
          </h3>
          <button onClick={onReset} className="text-sm font-semibold text-primary hover:underline">
            Reset
          </button>
        </div>

        {/* Category */}
        <section className="mb-6">
          <h4 className={heading}>Category</h4>
          {categories.map((c) => (
            <button
              key={c.name}
              onClick={() => onCategory(c.name)}
              className={`flex w-full items-center justify-between rounded-lg px-2 py-2 text-sm transition-colors hover:bg-secondary ${
                activeCategory === c.name ? "bg-secondary font-semibold text-primary" : ""
              }`}
            >
              <span>{c.name}</span>
              <small className="text-muted-foreground">{c.count}</small>
            </button>
          ))}
        </section>

        {/* Type */}
        <section className="mb-6">
          <h4 className={heading}>Type</h4>
          {[
            ["all", "All"],
            ["otc", "Over the counter"],
            ["rx", "Prescription only"],
          ].map(([value, label]) => (
            <label key={value} className="flex cursor-pointer items-center gap-2 py-2 text-sm">
              <input
                type="radio"
                name="type"
                checked={filters.type === value}
                onChange={() => onChange({ type: value })}
                className="size-4 accent-primary"
              />
              {label}
            </label>
          ))}
        </section>

        {/* Availability */}
        <section className="mb-6">
          <h4 className={heading}>Availability</h4>
          <label className="flex cursor-pointer items-center gap-2 py-2 text-sm">
            <input
              type="checkbox"
              checked={filters.inStock}
              onChange={(e) => onChange({ inStock: e.target.checked })}
              className="size-4 accent-primary"
            />
            In stock only
          </label>
        </section>

        {/* Company */}
        <section className="mb-6">
          <h4 className={heading}>Company</h4>
          <select
            value={filters.company}
            onChange={(e) => onChange({ company: e.target.value })}
            className="h-10 w-full rounded-xl border border-border bg-card px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {companies.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </section>

        {/* Sort */}
        <section>
          <h4 className={heading}>Sort by</h4>
          <select
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value })}
            className="h-10 w-full rounded-xl border border-border bg-card px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="name">Name</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </section>
      </aside>
    </div>
  )
}