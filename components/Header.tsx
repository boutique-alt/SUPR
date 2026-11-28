"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SuprLogo } from "./SuprLogo";
import { Phone, Mail, MapPin, Menu, X, ArrowUpRight } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0D1520] font-sans">
      {/* 1. Top Contact Bar (Desktop: Phone + Email + Location on left, Green Specialist badge on right; Mobile: Phone + Email centered) */}
      <div className="bg-[#0B121C] text-[11px] sm:text-xs text-[#CBD5E1] border-b border-[#1E293B]/60 py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex justify-center lg:justify-between items-center font-nav">
          
          {/* Left coordinates */}
          <div className="flex items-center gap-3 sm:gap-6 text-[11.5px]">
            <a 
              href="tel:+919818596803" 
              className="flex items-center gap-1.5 hover:text-[#D6B265] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D6B265]" />
              <span className="text-white/90 font-medium">+91 98185 96803</span>
            </a>
            <span className="text-stone-600 font-light">|</span>
            <a 
              href="mailto:suprfinancing@gmail.com" 
              className="flex items-center gap-1.5 hover:text-[#D6B265] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#D6B265]" />
              <span className="text-white/90 font-medium">suprfinancing@gmail.com</span>
            </a>
            <span className="hidden md:inline-block text-stone-600 font-light">|</span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-[#D6B265]" />
              <span>Udyog Vihar Phase V, Gurugram</span>
            </span>
          </div>

          {/* Right pulse indicator (Desktop matching reference) */}
          <div className="hidden lg:flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-[11px] font-semibold text-emerald-400 uppercase tracking-wider font-nav">
              CGTMSE & MSME DEBT SPECIALISTS
            </span>
          </div>

        </div>
      </div>

      {/* 2. Main Institutional Navigation Bar */}
      <nav className="bg-[#0D1520] border-b border-[#1E293B]/70 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 sm:h-20">
          
          {/* Left: Shield Monogram Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <SuprLogo size="md" variant="light" />
          </Link>

          {/* Desktop Center Links (Exact match with reference: Home, About & Leadership, Contact Us) */}
          <div className="hidden md:flex items-center space-x-10 font-nav">
            <Link 
              href="/" 
              className="text-sm font-semibold text-white hover:text-[#D6B265] transition-colors tracking-wide"
            >
              Home
            </Link>
            <Link 
              href="/about" 
              className="text-sm font-medium text-[#E2E8F0] hover:text-[#D6B265] transition-colors tracking-wide"
            >
              About & Leadership
            </Link>
            <Link 
              href="/contact" 
              className="text-sm font-medium text-[#E2E8F0] hover:text-[#D6B265] transition-colors tracking-wide"
            >
              Contact Us
            </Link>
          </div>

          {/* Right Action: Gold Pill Button + Hamburger Menu */}
          <div className="flex items-center gap-3 sm:gap-4 font-nav">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-bold tracking-wider bg-gradient-to-r from-[#DFB963] via-[#D3A94C] to-[#C59938] hover:brightness-105 text-[#111827] shadow-sm transition-all uppercase"
            >
              <span>STRUCTURE YOUR DEBT</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#111827] stroke-[2.5]" />
            </Link>

            {/* Hamburger Menu (Mobile Only - Hidden on Desktop) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 sm:p-1.5 text-white hover:text-[#D6B265] transition-colors md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6 stroke-[2]" />}
            </button>
          </div>

        </div>

        {/* Mobile / Toggle Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="bg-[#0B121C] border-t border-[#1E293B] py-3 px-3 space-y-2 font-nav md:hidden">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-white hover:text-[#D6B265]"
            >
              Home
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#D6B265]"
            >
              About & Leadership
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-[#E2E8F0] hover:text-[#D6B265]"
            >
              Contact Us
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
