"use client";

import { useState } from "react";
import { Sparkles, Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#030014]/65 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-brand-purple to-brand-cyan p-[1px] transition-transform duration-300 group-hover:scale-105">
              <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#090522]">
                <Sparkles className="h-4.5 w-4.5 text-brand-cyan group-hover:text-brand-purple transition-colors duration-300" />
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              MindFlow<span className="bg-gradient-to-r from-brand-cyan to-brand-purple bg-clip-text text-transparent">AI</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-300 transition-colors hover:text-white hover:text-glow-cyan">
              Features
            </a>
            <a href="#pricing" className="text-sm font-medium text-slate-300 transition-colors hover:text-white hover:text-glow-purple">
              Pricing
            </a>
            <a href="#" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
              Resources
            </a>
            <a href="#" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
              Integrations
            </a>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer">
              Sign In
            </button>
            <button className="relative group overflow-hidden rounded-full p-[1px] cursor-pointer">
              <span className="absolute inset-0 bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-emerald animate-border-shimmer bg-[length:200%_auto]"></span>
              <div className="relative flex items-center gap-1.5 rounded-full bg-[#030014] px-5 py-2 text-sm font-semibold text-white transition-colors duration-300 group-hover:bg-transparent">
                Start Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-white/10 hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out border-b border-white/[0.06] bg-[#030014]/95 backdrop-blur-lg ${
          isOpen ? "max-h-80 opacity-100 py-4" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="space-y-1 px-4 pb-3 pt-2">
          <a
            href="#features"
            onClick={() => setIsOpen(false)}
            className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-white/5 hover:text-white"
          >
            Features
          </a>
          <a
            href="#pricing"
            onClick={() => setIsOpen(false)}
            className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-white/5 hover:text-white"
          >
            Pricing
          </a>
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-white/5 hover:text-white"
          >
            Resources
          </a>
          <a
            href="#"
            onClick={() => setIsOpen(false)}
            className="block rounded-md px-3 py-2 text-base font-medium text-slate-300 hover:bg-white/5 hover:text-white"
          >
            Integrations
          </a>
          <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
            <button className="w-1/2 text-center text-sm font-semibold text-slate-300 hover:text-white py-2">
              Sign In
            </button>
            <button className="w-1/2 flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-brand-cyan to-brand-purple py-2 text-sm font-semibold text-white">
              Start Free
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
