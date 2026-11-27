"use client";

import React, { useState } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  ShieldAlert, 
  Building2,
  FileCheck,
  Send,
  HelpCircle
} from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    facilityType: "CGTMSE Loans for MSME",
    loanQuantum: "₹1 Crore - ₹5 Crores",
    collateralStatus: "Collateral Shortage (Seeking CGTMSE / Cashflow-based)",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#080E1E] text-slate-100 min-h-screen">
      
      {/* HEADER SECTION */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 bg-gradient-to-b from-[#0B1528] to-[#080E1E] border-b border-white/10 overflow-hidden">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13223D] border border-[#C5A059]/30 text-xs uppercase tracking-widest text-[#DFC688] mb-6">
            <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Confidential Financial Assessment</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Structure Your Credit Requirement with <span className="gold-gradient-text">Senior Advisors</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Whether you are expanding manufacturing operations, resolving working capital shortages, or seeking collateral-free CGTMSE funding, our Gurugram advisory desk is here to assist.
          </p>
        </div>
      </section>

      {/* MAIN TWO-COLUMN CONTACT & FORM SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT COLUMN: CONTACT DETAILS & CREDIBILITY */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C5A059] font-mono">
                Direct Touchpoints
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                Corporate Office
              </h2>
              <p className="text-sm text-slate-400 mt-2">
                Situated in Gurugram's prime industrial and commercial belt, strategically positioned for NCR corporate and MSME clients.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-4">
              
              {/* Address Card */}
              <div className="bg-[#0B1528] rounded-xl p-6 border border-white/10 hover:border-[#C5A059]/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#13223D] border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#C5A059]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Registered Office</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      4th Floor, Enkay Centre, Wing B,<br />
                      Udyog Vihar Phase V, Gurugram, Haryana - 122016
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-[#0B1528] rounded-xl p-6 border border-white/10 hover:border-[#C5A059]/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#13223D] border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#C5A059]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Direct Phone / WhatsApp</h3>
                    <a 
                      href="tel:+919818596803" 
                      className="text-sm font-bold text-[#DFC688] hover:underline mt-1 block"
                    >
                      +91 98185 96803
                    </a>
                    <p className="text-[11px] text-slate-400 mt-0.5">Mon - Sat: 9:30 AM to 7:00 PM IST</p>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-[#0B1528] rounded-xl p-6 border border-white/10 hover:border-[#C5A059]/30 transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#13223D] border border-[#C5A059]/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#C5A059]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Advisory Email</h3>
                    <a 
                      href="mailto:suprfinancing@gmail.com" 
                      className="text-sm font-bold text-[#DFC688] hover:underline mt-1 block break-all"
                    >
                      suprfinancing@gmail.com
                    </a>
                    <p className="text-[11px] text-slate-400 mt-0.5">Expected response within 24 business hours</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Confidentiality Guarantee */}
            <div className="p-5 rounded-xl bg-gradient-to-r from-[#13223D]/60 to-[#0A1224] border border-[#C5A059]/20 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#DFC688] uppercase tracking-wider">
                <FileCheck className="w-4 h-4 text-[#C5A059]" />
                <span>Strict Client Confidentiality</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                All financial summaries, GST reports, and borrower information shared with SUPR Financing Services are protected under stringent non-disclosure practices.
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: INTERACTIVE BORROWER INQUIRY FORM */}
          <div className="lg:col-span-7">
            <div className="bg-[#0B1528] rounded-2xl p-8 sm:p-10 border border-[#C5A059]/30 shadow-2xl relative">
              
              {submitted ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-white">
                    Requirement Successfully Submitted
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-white font-medium">{formData.fullName}</span>. An advisory partner will review your business borrowing requirements and reach out at <span className="text-[#DFC688]">{formData.phone}</span> shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-[#13223D] text-xs uppercase tracking-wider text-slate-200 hover:text-white border border-white/10"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-white/10 pb-4">
                    <h3 className="text-xl font-serif font-bold text-white">
                      Debt Requirement Assessment Form
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Fill out your business requirements below to schedule a preliminary deal review.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                        Promoter / Director Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        placeholder="e.g. Ramesh Sharma"
                        className="w-full bg-[#080E1E] border border-white/15 focus:border-[#C5A059] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                      />
                    </div>

                    {/* Company Name */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                        Enterprise / Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                        placeholder="e.g. Acme Manufacturing Ltd."
                        className="w-full bg-[#080E1E] border border-white/15 focus:border-[#C5A059] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                        Contact Number (WhatsApp enabled) *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full bg-[#080E1E] border border-white/15 focus:border-[#C5A059] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                      />
                    </div>

                    {/* Email Address */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="e.g. finance@acme.com"
                        className="w-full bg-[#080E1E] border border-white/15 focus:border-[#C5A059] rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Facility Type */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                        Primary Facility Required *
                      </label>
                      <select
                        value={formData.facilityType}
                        onChange={(e) => setFormData({...formData, facilityType: e.target.value})}
                        className="w-full bg-[#080E1E] border border-white/15 focus:border-[#C5A059] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                      >
                        <option value="CGTMSE Loans for MSME">CGTMSE Collateral-Free Loan</option>
                        <option value="Working Capital / CC / OD">Working Capital (CC / OD / LC)</option>
                        <option value="Capex Term Loan">Capex / Expansion Term Loan</option>
                        <option value="Loan Against Property (LAP)">Loan Against Property (LAP)</option>
                        <option value="Real Estate Construction Funding">Real Estate Project / Inventory Funding</option>
                        <option value="Stressed Asset / NCLT Restructuring">Stressed Asset / IBC Turnaround</option>
                        <option value="Other Structured Debt">Other Bespoke Debt Requirement</option>
                      </select>
                    </div>

                    {/* Funding Quantum */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                        Estimated Capital Needed *
                      </label>
                      <select
                        value={formData.loanQuantum}
                        onChange={(e) => setFormData({...formData, loanQuantum: e.target.value})}
                        className="w-full bg-[#080E1E] border border-white/15 focus:border-[#C5A059] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                      >
                        <option value="₹50 Lakhs - ₹1 Crore">₹50 Lakhs - ₹1 Crore</option>
                        <option value="₹1 Crore - ₹5 Crores">₹1 Crore - ₹5 Crores</option>
                        <option value="₹5 Crores - ₹20 Crores">₹5 Crores - ₹20 Crores</option>
                        <option value="₹20 Crores - ₹50 Crores">₹20 Crores - ₹50 Crores</option>
                        <option value="₹50 Crores+">₹50 Crores+</option>
                      </select>
                    </div>
                  </div>

                  {/* Collateral Condition */}
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                      Collateral Situation
                    </label>
                    <select
                      value={formData.collateralStatus}
                      onChange={(e) => setFormData({...formData, collateralStatus: e.target.value})}
                      className="w-full bg-[#080E1E] border border-white/15 focus:border-[#C5A059] rounded-lg px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                    >
                      <option value="Collateral Shortage (Seeking CGTMSE / Cashflow-based)">
                        Collateral Shortage (Looking for CGTMSE / Cash-flow underwriting)
                      </option>
                      <option value="Adequate Property Collateral Available">
                        Adequate Industrial / Commercial / Residential Property Available
                      </option>
                      <option value="Real Estate Inventory / Project Receivables Available">
                        Project Receivables / Sold & Unsold Inventory Available
                      </option>
                      <option value="Special Situation / Distressed Asset Mandate">
                        Special Situation / NCLT Resolution Mandate
                      </option>
                    </select>
                  </div>

                  {/* Brief Message */}
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-slate-300 mb-1.5">
                      Brief Business & Purpose Details
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Mention your industry (e.g. auto components, pharmaceuticals), current annual turnover, and the purpose of the debt facility."
                      className="w-full bg-[#080E1E] border border-white/15 focus:border-[#C5A059] rounded-lg p-3 text-sm text-white placeholder-slate-500 outline-none transition-colors"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-lg text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-[#C5A059] to-[#DFC688] text-[#080E1E] hover:from-[#DFC688] hover:to-[#C5A059] shadow-xl shadow-[#C5A059]/20 transition-all flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <span>Request Confidential Credit Review</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Our debt advisory partners directly review all qualified corporate inquiries.</span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* EMBEDDED MAP SECTION */}
      <section className="border-t border-white/10 bg-[#050914] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
            <div>
              <h3 className="text-lg font-serif font-bold text-white">Find Us in Gurugram</h3>
              <p className="text-xs text-slate-400">Enkay Centre, Wing B, Udyog Vihar Phase V, Gurugram</p>
            </div>
            <a
              href="https://maps.google.com/?q=Enkay+Centre+Udyog+Vihar+Phase+V+Gurugram"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#DFC688] hover:underline flex items-center gap-1 font-mono"
            >
              Open in Google Maps <ArrowRight className="w-3 h-3" />
            </a>
          </div>

          <div className="w-full h-80 rounded-xl overflow-hidden border border-white/15 relative">
            <iframe
              title="SUPR Financing Services Location"
              src="https://maps.google.com/maps?q=Enkay%20Centre,%20Udyog%20Vihar%20Phase%20V,%20Gurugram&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 filter grayscale contrast-125 opacity-85"
              loading="lazy"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
