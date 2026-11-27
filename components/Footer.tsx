import React from "react";
import Link from "next/link";
import { SuprLogo } from "./SuprLogo";
import { Phone, Mail, MapPin, ArrowRight, ShieldCheck, Award, Briefcase } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050914] text-slate-300 border-t border-[#C5A059]/20 relative overflow-hidden">
      {/* Decorative ambient background blur */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-4">
            <SuprLogo size="md" />
            <p className="text-sm text-slate-400 leading-relaxed pt-2">
              Arranging Debt for MSME Clients & Corporates across India. Specializing in CGTMSE Loans, Working Capital, Term Loans, and Structured Credit Advisory with 40+ years of institutional pedigree.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#DFC688] font-mono tracking-wider">
              <span>SECURE</span> • <span>GROW</span> • <span>SCALE</span>
            </div>
          </div>

          {/* Col 2: Services / Solutions */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Debt Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/contact" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C5A059]" />
                  <span>CGTMSE Loans for MSME</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C5A059]" />
                  <span>Working Capital & Term Loans</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C5A059]" />
                  <span>Funding via Banks, NBFCs & AIFs</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C5A059]" />
                  <span>Loan Against Property (LAP)</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C5A059]" />
                  <span>Real Estate Project Funding</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C5A059]" />
                  <span>Stressed Asset / IBC Advisory</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Leadership & Governance */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Leadership
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="border-b border-white/5 pb-2">
                <p className="text-white font-medium">Mr. Aditya Rawat, FCA</p>
                <p className="text-xs text-[#C5A059]">Veteran CA | 40+ Yrs Industry Exp</p>
              </li>
              <li className="border-b border-white/5 pb-2">
                <p className="text-white font-medium">Prateek Khendelwal, CA</p>
                <p className="text-xs text-[#C5A059]">Debt Syndication | Ex-PepsiCo, Vedanta</p>
              </li>
              <li>
                <p className="text-white font-medium">Mrs. Surbhi Rawat</p>
                <p className="text-xs text-[#C5A059]">CA Finalist | Credit & MSME Advisory</p>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate Office */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Gurugram Office
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                <span>
                  4th Floor, Enkay Centre, Wing B, Udyog Vihar Phase V, Gurugram, Haryana - 122016
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href="tel:+919818596803" className="hover:text-white transition-colors">
                  +91 98185 96803
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <a href="mailto:suprfinancing@gmail.com" className="hover:text-white transition-colors break-all">
                  suprfinancing@gmail.com
                </a>
              </div>
              <div className="pt-2">
                <span className="inline-block text-xs bg-[#13223D] text-slate-300 px-3 py-1 rounded border border-[#C5A059]/20">
                  Domain: suprfinancing.in
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 SUPR Financing Services. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-slate-300 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-slate-300 transition-colors">Leadership</Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
