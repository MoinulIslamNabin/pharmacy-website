const linkClass =
  "block py-1 text-left opacity-80 transition-opacity hover:opacity-100 focus-visible:opacity-100"

export default function Footer({ onNavigate = () => {} }) {
  const go = (name) => {
    onNavigate(name)
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="mt-12 bg-[#192D28] pb-6 pt-12 text-sm text-[#cfe0da]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div
              className="mb-4 flex items-center gap-2 text-xl font-extrabold text-white"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              <span className="grid size-8 place-items-center rounded-xl bg-[#25A982] text-white">+</span>
              OpenPharm
            </div>
            <p className="max-w-xs opacity-80">
              An open-source pharmacy template that any local pharmacy can adopt and customise.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-4 font-bold text-white" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>Shop</h3>
            <button onClick={() => go("All medicines")} className={linkClass}>All medicines</button>
            <button onClick={() => go("Pain & Fever")} className={linkClass}>Pain &amp; Fever</button>
            <button onClick={() => go("Gastric")} className={linkClass}>Gastric</button>
            <button onClick={() => go("Antibiotics")} className={linkClass}>Antibiotics</button>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 font-bold text-white" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>Company</h3>
            <a href="#" className={linkClass}>About</a>
            <a href="#" className={linkClass}>Contact</a>
            <a
              href="https://github.com/MoinulIslamNabin/pharmacy-website"
              target="_blank"
              rel="noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-4 font-bold text-white" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>Support</h3>
            <a href="#" className={linkClass}>Delivery info</a>
            <a href="#" className={linkClass}>Returns</a>
            <a href="#" className={linkClass}>Privacy</a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-4 text-[13px] opacity-70">
          © {new Date().getFullYear()} OpenPharm · Demo front-end with sample data. Always consult a doctor before taking medicine.
        </div>
      </div>
    </footer>
  )
}