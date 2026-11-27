import React from "react";
import { SuprLogo } from "./SuprLogo";
import { Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050914] text-slate-300 border-t border-[#C5A059]/20 relative overflow-hidden">
      {/* Decorative ambient background blur */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 relative z-10">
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

          {/* Col 2: Services / Solutions (Normal text without links) */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Debt Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/60 shrink-0" />
                <span>CGTMSE Loans for MSME</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/60 shrink-0" />
                <span>Working Capital & Term Loans</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/60 shrink-0" />
                <span>Funding via Banks, NBFCs & AIFs</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/60 shrink-0" />
                <span>Loan Against Property (LAP)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/60 shrink-0" />
                <span>Real Estate Project Funding</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]/60 shrink-0" />
                <span>Stressed Asset / IBC Advisory</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Leadership & Governance (Only Aditya & Surbhi) */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 border-l-2 border-[#C5A059] pl-3">
              Leadership
            </h3>
            <ul className="space-y-3.5 text-sm text-slate-400">
              <li className="border-b border-white/5 pb-2.5">
                <p className="text-white font-medium">Mr. Aditya Rawat, FCA</p>
                <p className="text-xs text-[#C5A059] mt-0.5">Veteran CA | 40+ Yrs Industry Exp</p>
              </li>
              <li>
                <p className="text-white font-medium">Mrs. Surbhi Rawat</p>
                <p className="text-xs text-[#C5A059] mt-0.5">CA Finalist | Credit & MSME Advisory</p>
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
                <span>+91 98185 96803</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className="break-all">suprfinancing@gmail.com</span>
              </div>
              <div className="pt-2">
                <span className="inline-block text-xs bg-[#13223D] text-slate-300 px-3 py-1 rounded border border-[#C5A059]/20 font-mono">
                  suprfinancing.in
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Copyright & Pixel Solution Attribution */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© 2026 SUPR Financing Services. All rights reserved.</p>
          <p className="flex items-center gap-1 text-[11px] text-slate-400">
            <span>Made by</span>
            <a 
              href="https://www.pixelsolution.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#DFC688] hover:text-white transition-colors underline underline-offset-2 font-medium"
            >
              Pixel Solution
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
