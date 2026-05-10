import React from 'react'
import { ArrowRight } from 'lucide-react'

const HeaderNew = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e7e9f2] bg-white/95 text-foreground backdrop-blur">
      <div className="container flex h-20 items-center justify-between gap-4">
        <a href="/" className="group flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-[#ffaf0a] shadow-[0_0_30px_rgba(255,175,10,0.25)]">
            <img src="/favicon.svg" alt="WNS Logo" className="h-6 w-6" />
          </span>
          <div>
            <p className="text-2xl font-bold leading-none text-[#ffb20e]">WNS</p>
            <p className="text-sm text-slate-600 transition-colors group-hover:text-slate-800">
              Woodall Network Solutions
            </p>
          </div>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          <a href="#services" className="text-slate-700 transition-colors hover:text-[#ff9f00]">
            Services
          </a>
          <a href="#about" className="text-slate-700 transition-colors hover:text-[#ff9f00]">
            About
          </a>
          <a href="#contact" className="text-slate-700 transition-colors hover:text-[#ff9f00]">
            Contact
          </a>
        </nav>
        <div className="hidden sm:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-sm bg-[#ffaf0a] px-6 py-3 text-sm font-bold text-black transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(255,175,10,0.25)]"
          >
            Get Quote
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  )
}

export default HeaderNew
