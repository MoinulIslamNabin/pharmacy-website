import { Pill } from "lucide-react"
import { Button } from "@/components/ui/button"

function StockTag({ stock }) {
  if (stock === 0)
    return <span className="rounded-full bg-[#FDE7EB] px-2 text-xs font-semibold leading-5 text-[#EF3D5F]">Out of stock</span>
  if (stock < 20)
    return <span className="rounded-full bg-[#FFF3D9] px-2 text-xs font-semibold leading-5 text-[#9A6A00]">Low stock</span>
  return <span className="rounded-full bg-secondary px-2 text-xs font-semibold leading-5 text-primary">In stock</span>
}

export default function ProductCard({ medicine, onAdd, onSeeAlternatives }) {
  const m = medicine
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-0.5 hover:border-[#25A982]">
      <div className="relative grid h-28 place-items-center bg-secondary">
        <Pill className={`size-12 ${m.rx ? "text-[#EF3D5F]" : "text-[#25A982]"}`} strokeWidth={1.5} />
        {m.rx && (
          <span className="absolute left-2 top-2 rounded-full bg-[#FDE7EB] px-2 text-xs font-semibold leading-5 text-[#EF3D5F]">
            Rx required
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-base font-bold" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>{m.brand}</h3>
        <p className="text-[13px] text-muted-foreground">{m.generic} <br></br> {m.strength}</p>
        <p className="text-[13px] text-muted-foreground font-bold">by {m.company}</p>
        <p className="mt-2 text-lg font-bold">৳{m.price} <small className="text-xs font-normal text-muted-foreground">/ unit</small></p>
        <div><StockTag stock={m.stock} /></div>
        {m.stock > 0 ? (
          <Button className="mt-2 h-10 rounded-xl" onClick={() => onAdd(m)}>Add to cart</Button>
        ) : (
          <Button variant="secondary" className="mt-2 h-10 rounded-xl" onClick={() => onSeeAlternatives(m)}>
            See alternatives
          </Button>
        )}
      </div>
    </div>
  )
}