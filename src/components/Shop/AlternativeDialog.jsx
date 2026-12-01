import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function AlternativesDialog({ medicine, all, onClose, onAdd }) {
  const alternatives = medicine
    ? all.filter((x) => x.generic === medicine.generic && x.id !== medicine.id && x.stock > 0)
    : []

  return (
    <Dialog open={!!medicine} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle>{medicine?.brand} is unavailable</DialogTitle>
          <DialogDescription>
            Same generic (<b>{medicine?.generic}</b>) from other companies:
          </DialogDescription>
        </DialogHeader>

        {alternatives.length === 0 ? (
          <p className="text-sm text-muted-foreground">No equivalent in stock right now.</p>
        ) : (
          <ul>
            {alternatives.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-4 border-t border-border py-3">
                <div>
                  <b>{a.brand}</b>
                  {a.rx && <span className="ml-2 rounded-full bg-[#FDE7EB] px-2 text-xs font-semibold text-[#EF3D5F]">Rx</span>}
                  <p className="text-[13px] text-muted-foreground">{a.company} · {a.strength} · ৳{a.price}</p>
                </div>
                <Button className="rounded-xl" onClick={() => { onAdd(a); onClose() }}>Add</Button>
              </li>
            ))}
          </ul>
        )}
      </DialogContent>
    </Dialog>
  )
}