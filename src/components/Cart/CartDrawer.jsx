import { useState } from "react"
import { Minus, Plus, Trash2, Upload, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"

export default function CartDrawer({
  open,
  onOpenChange,
  items,          // [{ ...medicine, qty }]
  onChangeQty,    // (id, delta) => void
  onRemove,       // (id) => void
  onPlaceOrder,   // () => void
}) {
  const [rxFile, setRxFile] = useState(null)

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const needsRx = items.some((i) => i.rx)
  const canOrder = items.length > 0 && (!needsRx || rxFile)

  const placeOrder = () => {
    onPlaceOrder()
    setRxFile(null)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-6">
          <SheetTitle style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }} className="text-xl">
            Your cart
          </SheetTitle>
          <SheetDescription>
            {items.length === 0 ? "Nothing here yet." : `${items.length} item${items.length > 1 ? "s" : ""}`}
          </SheetDescription>
        </SheetHeader>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center text-muted-foreground">
              <div>
                <ShoppingCart className="mx-auto mb-3 size-10 opacity-40" />
                <p>Your cart is empty.</p>
              </div>
            </div>
          ) : (
            <ul>
              {items.map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-4 border-b border-border py-4">
                  <div className="min-w-0">
                    <b>{i.brand}</b>
                    {i.rx && (
                      <span className="ml-2 rounded-full bg-[#FDE7EB] px-2 text-xs font-semibold text-[#EF3D5F]">Rx</span>
                    )}
                    <p className="text-[13px] text-muted-foreground">{i.generic} · {i.company}</p>
                    <p className="text-[13px] text-muted-foreground">৳{i.price} × {i.qty} = <b className="text-foreground">৳{i.price * i.qty}</b></p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <Button variant="outline" size="icon" className="size-8 rounded-lg" onClick={() => onChangeQty(i.id, -1)} aria-label="Decrease quantity">
                      <Minus className="size-3" />
                    </Button>
                    <span className="w-7 text-center font-semibold">{i.qty}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="size-8 rounded-lg"
                      disabled={i.qty >= i.stock}
                      onClick={() => onChangeQty(i.id, 1)}
                      aria-label="Increase quantity"
                    >
                      <Plus className="size-3" />
                    </Button>
                    <Button variant="ghost" size="icon" className="size-8 rounded-lg text-[#EF3D5F]" onClick={() => onRemove(i.id)} aria-label="Remove item">
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-6">
            {needsRx && (
              <label className="mb-4 block cursor-pointer rounded-xl border-2 border-dashed border-[#25A982] bg-secondary p-4 text-sm">
                <span className="flex items-center gap-2 font-semibold">
                  <Upload className="size-4" /> Prescription required
                </span>
                <span className="mt-1 block text-muted-foreground">
                  {rxFile ? `Selected: ${rxFile.name}` : "Upload a photo or PDF to continue."}
                </span>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => setRxFile(e.target.files?.[0] ?? null)}
                />
              </label>
            )}

            <div className="mb-4 flex items-center justify-between">
              <span className="font-semibold">Total</span>
              <span className="text-xl font-bold">৳{total}</span>
            </div>

            <Button className="h-11 w-full rounded-xl" disabled={!canOrder} onClick={placeOrder}>
              Place order
            </Button>
            <Button variant="secondary" className="mt-2 h-11 w-full rounded-xl" onClick={() => onOpenChange(false)}>
              Continue shopping
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}