import { ShieldCheck, Replace } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero({ onShop = () => {}, onUploadRx = () => {} }) {
  return (
    <section className="mx-auto mt-6 max-w-[1200px] px-4 md:px-6">
      <div className="grid items-center gap-6 overflow-hidden rounded-[18px] bg-gradient-to-br from-[#0D684F] via-[#157A5E] to-[#25A982] p-8 text-white md:grid-cols-[1.3fr_1fr] md:p-12">
        <div>
          <h1
            className="mb-4 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            Genuine medicines, delivered to your door.
          </h1>
          <p className="mb-6 max-w-md text-white/90">
            Search by brand or generic name. If your medicine is unavailable, we
            suggest the same formula from other trusted companies.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={onShop}
              className="h-10 rounded-xl bg-white px-6 text-primary hover:bg-white/90 w-full lg:w-auto"
            >
              Shop now
            </Button>
            <Button
              onClick={onUploadRx}
              variant="outline"
              className="h-10 rounded-xl border-white/60 bg-transparent px-6 text-white hover:bg-white/15 hover:text-white w-full lg:w-auto"
            >
              Upload prescription
            </Button>
          </div>
        </div>

        
        <div className="hidden gap-2 md:grid">
          <div className="flex items-start gap-4 rounded-xl border border-white/25 bg-white/15 p-4 backdrop-blur">
            <Replace className="mt-1 size-5 shrink-0" />
            <div>
              <b className="block text-lg">Smart alternatives</b>
              <span className="text-sm text-white/85">Same generic, different brand</span>
            </div>
          </div>
          <div className="flex items-start gap-4 rounded-xl border border-white/25 bg-white/15 p-4 backdrop-blur">
            <ShieldCheck className="mt-1 size-5 shrink-0" />
            <div>
              <b className="block text-lg">Verified prescriptions</b>
              <span className="text-sm text-white/85">Checked by a licensed pharmacist</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}