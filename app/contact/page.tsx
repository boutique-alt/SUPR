"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Building2,
  FileCheck,
  Send,
  HelpCircle,
  ExternalLink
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
  const [waUrl, setWaUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Construct formatted WhatsApp message
    const messageLines = [
      `*New Debt Requirement - SUPR Financing Services*`,
      `---------------------------------------`,
      `👤 *Promoter / Director:* ${formData.fullName}`,
      `🏢 *Enterprise / Company:* ${formData.companyName}`,
      `📞 *Phone (WhatsApp):* ${formData.phone}`,
      `✉️ *Corporate Email:* ${formData.email}`,
      `🏦 *Facility Required:* ${formData.facilityType}`,
      `💰 *Estimated Capital:* ${formData.loanQuantum}`,
      `🛡️ *Collateral Status:* ${formData.collateralStatus}`,
      formData.message ? `📝 *Details / Notes:* ${formData.message}` : null,
      `---------------------------------------`,
      `_Sent via suprfinancing.in priority debt assessment form_`
    ].filter(Boolean).join("\n");

    const targetNumber = "919818596803";
    const encodedMessage = encodeURIComponent(messageLines);
    const generatedUrl = `https://api.whatsapp.com/send?phone=${targetNumber}&text=${encodedMessage}`;

    setWaUrl(generatedUrl);
    setSubmitted(true);

    // Automatically trigger WhatsApp in new tab/app
    if (typeof window !== "undefined") {
      window.open(generatedUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="bg-[#FAF6EE] text-[#1F242E] min-h-screen">
      
      {/* HERO / HEADER SECTION */}
      <section className="relative pt-12 pb-14 md:pt-20 md:pb-20 bg-gradient-to-b from-[#F7F1E5] via-[#FAF6EE] to-[#FAF6EE] border-b border-[#E8DFCE] overflow-hidden">
        {/* Soft Golden Ambient Orbs & Arcs */}
        <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-[#D6B265]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-10 left-10 w-96 h-48 border-t border-[#D6B265]/25 rounded-tl-[120px] pointer-events-none hidden md:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#D6B265]/40 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8F6B1D] shadow-sm mb-5">
            <Mail className="w-3.5 h-3.5 text-[#B88728]" />
            <span>Confidential Financial Assessment</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#1F242E] tracking-normal max-w-4xl mx-auto leading-[1.3] sm:leading-[1.26]">
            Structure Your Credit Requirement with{" "}
            <span className="text-[#B88728]">Senior Advisors</span>
          </h1>

          <div className="w-14 h-[2px] bg-[#D6B265] mx-auto mt-5 mb-5 rounded-full" />

          <p className="text-sm sm:text-base text-[#4F5765] max-w-2xl mx-auto leading-relaxed">
            Whether you are expanding manufacturing operations, resolving working capital shortages, or seeking collateral-free CGTMSE funding, our Gurugram advisory desk provides institutional deal structuring.
          </p>
        </div>
      </section>

      {/* MAIN TWO-COLUMN CONTACT & FORM SECTION */}
      <section className="py-12 sm:py-16 md:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: CONTACT DETAILS & CREDIBILITY */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#B88728] font-bold">
                Direct Touchpoints
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1F242E] mt-1">
                Corporate Headquarters
              </h2>
              <p className="text-xs sm:text-sm text-[#5C6475] mt-2 leading-relaxed">
                Situated in Gurugram's prime industrial belt, strategically positioned for NCR corporate and MSME promoters.
              </p>
            </div>

            {/* Direct Cards */}
            <div className="space-y-3.5">
              
              {/* Address Card */}
              <div className="bg-white rounded-xl p-5 sm:p-6 border border-[#E8DFCE] shadow-sm hover:border-[#D6B265]/60 hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FAF6EE] border border-[#D6B265]/40 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-[#B88728]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F242E]">Registered Office</h3>
                    <p className="text-xs text-[#5C6475] mt-1 leading-relaxed">
                      4th Floor, Enkay Centre, Wing B,<br />
                      Udyog Vihar Phase V, Gurugram, Haryana - 122016
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone Card */}
              <div className="bg-white rounded-xl p-5 sm:p-6 border border-[#E8DFCE] shadow-sm hover:border-[#D6B265]/60 hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FAF6EE] border border-[#D6B265]/40 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-[#B88728]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F242E]">Direct Phone & WhatsApp</h3>
                    <a 
                      href="tel:+919818596803" 
                      className="text-sm font-bold text-[#B88728] hover:text-[#8F6B1D] hover:underline mt-1 block"
                    >
                      +91 98185 96803
                    </a>
                    <p className="text-[11px] text-[#7A8293] mt-0.5">Mon - Sat: 9:30 AM to 7:00 PM IST</p>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white rounded-xl p-5 sm:p-6 border border-[#E8DFCE] shadow-sm hover:border-[#D6B265]/60 hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#FAF6EE] border border-[#D6B265]/40 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-[#B88728]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1F242E]">Advisory Desk Email</h3>
                    <a 
                      href="mailto:suprfinancing@gmail.com" 
                      className="text-sm font-bold text-[#B88728] hover:text-[#8F6B1D] hover:underline mt-1 block break-all"
                    >
                      suprfinancing@gmail.com
                    </a>
                    <p className="text-[11px] text-[#7A8293] mt-0.5">Prompt response within 24 business hours</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Confidentiality Guarantee */}
            <div className="p-5 rounded-xl bg-[#F4EFE6] border border-[#D6B265]/35 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8F6B1D] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#B88728]" />
                <span>Institutional Non-Disclosure Policy</span>
              </div>
              <p className="text-xs text-[#5C6475] leading-relaxed">
                All business plans, financials, GST filings, and quantum requests submitted to SUPR Financing Services are safeguarded under strict NDAs and bank secrecy principles.
              </p>
            </div>

            {/* Quick Pedigree Highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-white/90 p-3.5 rounded-lg border border-[#E8DFCE] text-center">
                <p className="text-xl font-serif font-bold text-[#1F242E]">40+ Yrs</p>
                <p className="text-[11px] text-[#7A8293] mt-0.5">Senior Banking Pedigree</p>
              </div>
              <div className="bg-white/90 p-3.5 rounded-lg border border-[#E8DFCE] text-center">
                <p className="text-xl font-serif font-bold text-[#B88728]">₹10 Cr</p>
                <p className="text-[11px] text-[#7A8293] mt-0.5">CGTMSE Limit Specialist</p>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: ASSESSMENT INQUIRY FORM */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-9 border border-[#D6B265]/40 shadow-xl shadow-[#D6B265]/10 relative">
              
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#1F242E]">
                    Opening WhatsApp with Your Details
                  </h3>
                  <p className="text-sm text-[#5C6475] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-[#1F242E] font-semibold">{formData.fullName}</span>. Your credit inquiry details have been packaged. WhatsApp should automatically open with your requirement.
                  </p>

                  {/* Direct WhatsApp Click Link if popup blocked */}
                  {waUrl && (
                    <div className="pt-2">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#25D366]/25 transition-all"
                      >
                        <span>Click to Open WhatsApp Chat</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  )}

                  <div className="pt-3">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#1F242E] text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#0D1520] transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-[#E8DFCE] pb-4">
                    <div className="inline-block text-[11px] font-bold uppercase tracking-[0.15em] text-[#B88728] mb-1">
                      Priority Assessment
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1F242E]">
                      Debt Requirement Assessment Form
                    </h3>
                    <p className="text-xs text-[#5C6475] mt-1">
                      Complete your facility details below to schedule a preliminary review with our partners.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3D4452] mb-1.5">
                        Promoter / Director Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                        placeholder="e.g. Ramesh Sharma"
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#1F242E] placeholder-[#8F96A5] outline-none transition-all shadow-inner"
                      />
                    </div>

                    {/* Company Name */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3D4452] mb-1.5">
                        Enterprise / Company Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                        placeholder="e.g. Acme Precision Ltd."
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#1F242E] placeholder-[#8F96A5] outline-none transition-all shadow-inner"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3D4452] mb-1.5">
                        Contact Number (WhatsApp) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        placeholder="e.g. +91 98765 43210"
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#1F242E] placeholder-[#8F96A5] outline-none transition-all shadow-inner"
                      />
                    </div>

                    {/* Email Address */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3D4452] mb-1.5">
                        Corporate Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="e.g. finance@acmeprecision.com"
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#1F242E] placeholder-[#8F96A5] outline-none transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Facility Type */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3D4452] mb-1.5">
                        Primary Facility Required <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.facilityType}
                        onChange={(e) => setFormData({...formData, facilityType: e.target.value})}
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#1F242E] outline-none transition-all"
                      >
                        <option value="CGTMSE Loans for MSME">CGTMSE Collateral-Free Loan</option>
                        <option value="Working Capital / CC / OD">Working Capital (CC / OD / LC)</option>
                        <option value="Capex Term Loan">Capex / Machinery Term Loan</option>
                        <option value="Loan Against Property (LAP)">Loan Against Property (LAP)</option>
                        <option value="Real Estate Construction Funding">Real Estate Construction & Receivables</option>
                        <option value="Stressed Asset / NCLT Restructuring">Stressed Asset / IBC Turnaround</option>
                        <option value="Other Structured Debt">Other Bespoke Debt Requirement</option>
                      </select>
                    </div>

                    {/* Funding Quantum */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[#3D4452] mb-1.5">
                        Estimated Capital Needed <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.loanQuantum}
                        onChange={(e) => setFormData({...formData, loanQuantum: e.target.value})}
                        className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#1F242E] outline-none transition-all"
                      >
                        <option value="₹50 Lakhs - ₹1 Crore">₹50 Lakhs - ₹1 Crore</option>
                        <option value="₹1 Crore - ₹5 Crores">₹1 Crore - ₹5 Crores</option>
                        <option value="₹5 Crores - ₹10 Crores">₹5 Crores - ₹10 Crores (CGTMSE Cap)</option>
                        <option value="₹10 Crores - ₹25 Crores">₹10 Crores - ₹25 Crores</option>
                        <option value="₹25 Crores - ₹50 Crores">₹25 Crores - ₹50 Crores</option>
                        <option value="₹50 Crores+">₹50 Crores+ (Consortium / Syndication)</option>
                      </select>
                    </div>
                  </div>

                  {/* Collateral Condition */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#3D4452] mb-1.5">
                      Current Collateral Status
                    </label>
                    <select
                      value={formData.collateralStatus}
                      onChange={(e) => setFormData({...formData, collateralStatus: e.target.value})}
                      className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:bg-white rounded-lg px-3.5 py-2.5 text-sm text-[#1F242E] outline-none transition-all"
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
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#3D4452] mb-1.5">
                      Brief Business & Purpose Details
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Mention your industry sector, current annual turnover, and the primary purpose of the facility (expansion, working capital, inventory, etc.)."
                      className="w-full bg-[#FAF6EE] border border-[#D8CEBA] focus:border-[#B88728] focus:bg-white rounded-lg p-3 text-sm text-[#1F242E] placeholder-[#8F96A5] outline-none transition-all shadow-inner"
                    />
                  </div>

                  {/* Submit Button matching the warm mustard gold hero button */}
                  <button
                    type="submit"
                    className="w-full py-4 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#DFB258] via-[#CF9D38] to-[#BC8622] text-[#1A1813] hover:brightness-105 active:scale-[0.99] shadow-lg shadow-[#CF9D38]/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Request Confidential Credit Review</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[11px] text-[#7A8293] pt-1">
                    <Clock className="w-3.5 h-3.5 text-[#B88728]" />
                    <span>Senior debt advisory partners directly review all corporate inquiries.</span>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>
      </section>

      {/* EMBEDDED MAP SECTION */}
      <section className="border-t border-[#E8DFCE] bg-[#F7F1E5] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
            <div>
              <h3 className="text-xl font-serif font-bold text-[#1F242E]">Find Us in Gurugram</h3>
              <p className="text-xs text-[#5C6475] mt-0.5">Enkay Centre, Wing B, Udyog Vihar Phase V, Gurugram, Haryana</p>
            </div>
            <a
              href="https://maps.google.com/?q=Enkay+Centre+Udyog+Vihar+Phase+V+Gurugram"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#8F6B1D] hover:text-[#6E4F0D] hover:underline flex items-center gap-1.5"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="w-full h-80 rounded-2xl overflow-hidden border border-[#D6B265]/40 shadow-md relative bg-white">
            <iframe
              title="SUPR Financing Services Location"
              src="https://maps.google.com/maps?q=Enkay%20Centre,%20Udyog%20Vihar%20Phase%20V,%20Gurugram&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 filter contrast-105 opacity-90"
              loading="lazy"
            />
          </div>
        </div>
      </section>

    </div>
  );
}
