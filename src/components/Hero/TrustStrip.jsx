import { Truck, BadgeCheck, FileText, MessageCircle } from "lucide-react"

const ITEMS = [
  { icon: Truck, title: "Fast delivery", sub: "Within 24 hours" },
  { icon: BadgeCheck, title: "100% genuine", sub: "Licensed suppliers" },
  { icon: FileText, title: "Rx support", sub: "Upload at checkout" },
  { icon: MessageCircle, title: "Pharmacist help", sub: "Ask anytime" },
]

export default function TrustStrip() {
  return (
    <section className="mx-auto mt-6 grid max-w-[1200px] grid-cols-1 gap-4 px-4 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
      {ITEMS.map(({ icon: Icon, title, sub }) => (
        <div
          key={title}
          className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary">
            <Icon className="size-5" />
          </span>
          <div>
            <b className="block text-[15px]">{title}</b>
            <small className="text-muted-foreground">{sub}</small>
          </div>
        </div>
      ))}
    </section>
  )
}