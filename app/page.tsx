import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Building2, 
  ShieldCheck, 
  TrendingUp, 
  Coins, 
  Landmark, 
  Briefcase, 
  CheckCircle2, 
  ArrowRight, 
  FileSpreadsheet, 
  Users, 
  ChevronRight, 
  PhoneCall,
  Sparkles,
  PieChart,
  Target,
  Clock
} from "lucide-react";

export default function HomePage() {
  const services = [
    {
      title: "CGTMSE Loans for MSMEs",
      tag: "Flagship Expertise",
      desc: "Collateral-free debt structuring up to eligible regulatory limits under the Credit Guarantee Scheme for Micro and Small Enterprises.",
      points: [
        "Eliminate collateral roadblocks for high-potential businesses",
        "Assistance in CMA data preparation & bankable business narrative",
        "Fast-track sanctions via public and private sector partner banks"
      ],
      icon: ShieldCheck,
      highlight: true
    },
    {
      title: "Funding via Banks, NBFCs & AIFs",
      tag: "Institutional Syndication",
      desc: "End-to-end debt syndication matching your capital structure with the right lending partners across institutional tiers.",
      points: [
        "PSU Banks, Top-tier Private Banks, & Special NBFCs",
        "Alternative Investment Funds (AIF) private credit desks",
        "Competitive interest rates and customized repayment tenors"
      ],
      icon: Landmark,
      highlight: false
    },
    {
      title: "Working Capital & Term Loans",
      tag: "Operational Scale",
      desc: "Optimizing your liquidity cycles through Cash Credit (CC), Overdraft (OD), Letters of Credit (LC), and Capex expansion term loans.",
      points: [
        "Receivables financing & supply chain credit optimization",
        "Long-term plant, machinery & facility expansion Capex",
        "Cash-flow based credit underwriting and ratio structuring"
      ],
      icon: TrendingUp,
      highlight: false
    },
    {
      title: "Loan Against Property (LAP)",
      tag: "Asset Monetization",
      desc: "Unlocking illiquid commercial, industrial, or residential asset value at competitive debt costs for business expansion.",
      points: [
        "High LTV (Loan-to-Value) structured commercial debt",
        "Flexible end-use covenants for working capital or refinancing",
        "Fast legal and technical appraisal coordination"
      ],
      icon: Building2,
      highlight: false
    },
    {
      title: "Real Estate Construction & Inventory Funding",
      tag: "Developer Debt",
      desc: "Specialized project finance for tier-1 & tier-2 developers across residential and commercial developments.",
      points: [
        "Construction finance tranche disbursement management",
        "Inventory funding against completed or near-completion units",
        "Last-mile financing mechanisms through AIF & NBFC funds"
      ],
      icon: Coins,
      highlight: false
    },
    {
      title: "Stressed Asset & Special Situation Funding",
      tag: "NCLT / IBC Advisory",
      desc: "Bespoke distressed debt solutions, resolution plan structuring, and lender consensus alignment for complex turnaround mandates.",
      points: [
        "IBC/NCLT resolution applicant credit underwriting",
        "Multi-lender consortium negotiation & OTS advisory",
        "Deep expertise led by former C-suite corporate leaders"
      ],
      icon: PieChart,
      highlight: false
    }
  ];

  return (
    <div className="relative">
      {/* HERO SECTION - 100% PIXEL MATCHING REFERENCE IMAGE (BOTH DESKTOP & MOBILE) */}
      <section className="relative pt-6 sm:pt-8 md:pt-12 pb-8 sm:pb-12 overflow-hidden bg-[#FAF6EE] text-[#1F242E] min-h-[660px] md:min-h-[720px] lg:min-h-[760px]">
        
        {/* Soft Golden Curvature Arc sweeping behind text on left */}
        <div 
          className="absolute -top-12 -left-16 md:-top-20 md:-left-20 w-[360px] sm:w-[500px] md:w-[650px] h-[360px] sm:h-[500px] md:h-[650px] rounded-full border border-[#D6B265]/35 pointer-events-none z-10"
        />

        {/* Ambient Top Golden Glow */}
        <div 
          className="absolute top-0 right-0 w-[350px] sm:w-[500px] md:w-[700px] h-[350px] sm:h-[500px] md:h-[700px] pointer-events-none opacity-30 z-0"
          style={{
            background: "radial-gradient(circle at 100% 0%, rgba(214, 178, 101, 0.35) 0%, transparent 65%)"
          }}
        />

        {/* Right Skyscraper Building Layer - Mobile uses clean_circle_building.png, Desktop uses full panorama desktop_building_panorama.png */}
        <div className="absolute top-0 right-0 w-[62%] sm:w-[56%] md:w-[50%] lg:w-[48%] h-full pointer-events-none select-none z-0">
          <div className="relative w-full h-[580px] sm:h-[680px] md:h-full">
            {/* Mobile building asset */}
            <Image
              src="/clean_circle_building.png"
              alt="Institutional Corporate Skyscraper"
              fill
              className="md:hidden object-contain object-top object-right"
              priority
            />
            {/* Desktop panorama building asset matching desktop reference exactly */}
            <Image
              src="/desktop_building_panorama.png"
              alt="Institutional Corporate Skyscraper Panorama"
              fill
              className="hidden md:block object-cover object-top object-right"
              priority
            />
          </div>
        </div>

        {/* Desktop Golden Wave Ribbons sweeping behind the towers */}
        <div className="hidden md:block absolute top-1/4 right-0 w-[450px] h-[300px] border-b border-[#D6B265]/30 rounded-bl-[200px] pointer-events-none z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          
          {/* Main Content Area - width matches reference exactly on both mobile and desktop */}
          <div className="relative pt-1 pb-4 w-[62%] sm:w-[58%] md:w-[54%] lg:w-[52%] z-20">
            
            {/* Top Short Gold Decorative Bar */}
            <div className="w-14 sm:w-16 h-[2.5px] bg-[#D6B265] mb-4 sm:mb-6" />

            {/* Exact Main Headline Matching Reference:
                Arranging Debt for
                MSMEs & Corporates
                With Institutional Rigour
            */}
            <h1 className="text-[28px] sm:text-[38px] md:text-[46px] lg:text-[54px] font-serif font-bold text-[#1F242E] tracking-tight leading-[1.12]">
              Arranging Debt for <br />
              <span className="text-[#D6B265] font-serif font-bold">MSMEs &amp; Corporates</span> <br />
              With Institutional Rigour
            </h1>

            {/* Second Short Gold Decorative Divider */}
            <div className="w-12 sm:w-14 h-[2px] bg-[#D6B265] my-3.5 sm:my-5" />

            {/* Descriptive Paragraph with Bolded '40+ years' and 'CGTMSE' */}
            <p className="text-[12px] sm:text-[14px] md:text-[15.5px] text-[#4A5568] leading-[1.62] font-body max-w-[280px] sm:max-w-[420px] md:max-w-xl">
              Bridging the gap between entrepreneurial ambition and bank credit committees. Backed by <strong className="text-[#1F242E] font-semibold">40+ years</strong> of senior industry expertise, we specialize in <strong className="text-[#D6B265] font-semibold">CGTMSE</strong> Collateral-Free Loans, Working Capital, and End-to-End Debt Syndication across India.
            </p>

            {/* Buttons: Mobile Stacked, Desktop Horizontal Row with exact styling */}
            <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-[230px] sm:max-w-none font-nav">
              
              {/* Primary Mustard-Gold Button */}
              <Link
                href="/contact"
                className="inline-flex items-center justify-between sm:justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl bg-gradient-to-r from-[#DFB963] via-[#D3A94C] to-[#C59938] text-[#1F242E] hover:brightness-105 shadow-md shadow-[#D3A94C]/25 transition-all uppercase"
              >
                {/* On mobile: 2-line title as requested */}
                <div className="flex sm:hidden flex-col text-left">
                  <span className="text-[10.5px] font-extrabold tracking-wider leading-tight">
                    EVALUATE YOUR LOAN
                  </span>
                  <span className="text-[10.5px] font-extrabold tracking-wider leading-tight">
                    ELIGIBILITY
                  </span>
                </div>
                {/* On desktop: single line matching desktop reference */}
                <span className="hidden sm:inline-block text-xs md:text-sm font-extrabold tracking-wider">
                  EVALUATE YOUR LOAN ELIGIBILITY
                </span>
                <ArrowRight className="w-4 h-4 text-[#1F242E] stroke-[2.5] shrink-0" />
              </Link>

              {/* Secondary White Pill Button */}
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2.5 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl text-xs md:text-sm font-bold text-[#1F242E] bg-white hover:bg-[#FAF6EE] border border-[#E2DBD0] shadow-sm hover:shadow transition-all whitespace-nowrap"
              >
                <Users className="w-4 h-4 text-[#D6B265] shrink-0" />
                <span>Meet Our Leadership Team</span>
              </Link>

            </div>

          </div>

          {/* EXACT BOTTOM 3-COLUMN UNIFIED STATISTICS PANEL (Desktop & Mobile matching reference) */}
          <div className="mt-8 sm:mt-12 md:mt-14 bg-[#FAF5EC] rounded-2xl p-4 sm:p-6 md:p-7 border border-[#D6B265]/35 shadow-md shadow-[#D6B265]/10 relative z-30">
            <div className="grid grid-cols-3 divide-x divide-[#D6B265]/35">
              
              {/* Statistic 1: 40+ Years */}
              <div className="px-1.5 sm:px-6 md:px-8 flex items-center sm:items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg bg-white border border-[#D6B265]/30 flex items-center justify-center shrink-0 shadow-xs">
                  <ShieldCheck className="w-4 h-4 sm:w-6 sm:h-6 text-[#D6B265]" />
                </div>
                <div>
                  <div className="text-base sm:text-2xl md:text-3xl font-serif font-bold text-[#1F242E] leading-tight">
                    40+
                  </div>
                  <div className="text-[9.5px] sm:text-xs md:text-sm text-[#5E6A7D] mt-0.5 leading-tight font-nav">
                    Years Cumulative Pedigree
                  </div>
                </div>
              </div>

              {/* Statistic 2: CGTMSE */}
              <div className="px-1.5 sm:px-6 md:px-8 flex items-center sm:items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg bg-white border border-[#D6B265]/30 flex items-center justify-center shrink-0 shadow-xs">
                  <Landmark className="w-4 h-4 sm:w-6 sm:h-6 text-[#D6B265]" />
                </div>
                <div>
                  <div className="text-base sm:text-2xl md:text-3xl font-serif font-bold text-[#1F242E] leading-tight">
                    CGTMSE
                  </div>
                  <div className="text-[9.5px] sm:text-xs md:text-sm text-[#5E6A7D] mt-0.5 leading-tight font-nav">
                    Collateral-Free Focus
                  </div>
                </div>
              </div>

              {/* Statistic 3: End-to-End */}
              <div className="px-1.5 sm:px-6 md:px-8 flex items-center sm:items-start gap-2 sm:gap-4">
                <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg bg-white border border-[#D6B265]/30 flex items-center justify-center shrink-0 shadow-xs">
                  <CheckCircle2 className="w-4 h-4 sm:w-6 sm:h-6 text-[#D6B265]" />
                </div>
                <div>
                  <div className="text-base sm:text-2xl md:text-3xl font-serif font-bold text-[#1F242E] leading-tight">
                    End-to-End
                  </div>
                  <div className="text-[9.5px] sm:text-xs md:text-sm text-[#5E6A7D] mt-0.5 leading-tight font-nav">
                    CMA to Disbursement
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Curved Golden Arc Line matching reference image */}
        <div className="absolute bottom-2 right-10 w-80 md:w-[480px] h-32 md:h-44 border-t border-[#D6B265]/30 rounded-tl-[160px] pointer-events-none" />

      </section>

      {/* SECTION 2: SPECIAL CGTMSE SPOTLIGHT BANNER - DEEP CHARCOAL NAVY (#111827 / #0F172A) */}
      <section className="bg-gradient-to-r from-[#0F172A] via-[#111827] to-[#0F172A] border-y border-[#C6A15B]/30 py-14 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#C6A15B] text-[#111827]">
                  Government Backed
                </span>
                <span className="text-xs text-[#E9CB87] tracking-widest uppercase font-nav">
                  No Third-Party Guarantee Required
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-snug">
                Specialized in CGTMSE Loans for Micro & Small Enterprises
              </h2>
              <p className="text-sm text-[#CBD5E1] max-w-3xl leading-relaxed">
                Are collateral shortages restricting your business expansion? Under the Credit Guarantee Trust for Micro and Small Enterprises (CGTMSE), eligible businesses can obtain credit facilities without offering immovable property collateral. We structure your case for rapid sanction.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C6A15B] hover:brightness-105 text-[#111827] text-xs font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#C6A15B]/20"
              >
                <span>Check CGTMSE Eligibility</span>
                <ArrowRight className="w-4 h-4 text-[#111827]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES & SOLUTIONS SUITE - 2 CARDS PER ROW ON MOBILE, 3 ON DESKTOP */}
      <section className="py-12 sm:py-20 md:py-24 bg-[#F8F6F0] text-[#20242B] border-b border-[#E7E2D6] relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16 space-y-2 sm:space-y-3">
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#8C6D2B] font-bold font-nav">
              Comprehensive Capital Suite
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#20242B] px-2">
              Debt Products Engineered for Every Stage of Enterprise Growth
            </h3>
            <p className="text-xs sm:text-sm md:text-base text-[#4A5568] px-2">
              From day-to-day liquidity and manufacturing expansion to multi-bank consortium debt and special situation restructuring.
            </p>
          </div>

          {/* Service Cards Grid - EXACT 2 CARDS PER ROW ON MOBILE (grid-cols-2), 3 ON DESKTOP (lg:grid-cols-3) */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8">
            {services.map((svc, idx) => {
              const Icon = svc.icon;
              return (
                <div 
                  key={idx}
                  className={`group relative rounded-xl p-3.5 sm:p-6 md:p-8 transition-all duration-300 flex flex-col justify-between ${
                    svc.highlight 
                      ? "bg-white border-2 border-[#C6A15B] shadow-xl shadow-stone-900/10" 
                      : "bg-white hover:bg-[#FCFBF8] border border-[#E2DBD0] hover:border-[#C6A15B]/60 shadow-md"
                  }`}
                >
                  <div>
                    {/* Header with Icon and Tag */}
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3 sm:mb-6">
                      <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg bg-[#F4F0E7] border border-[#C6A15B]/30 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                        <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-[#C6A15B]" />
                      </div>
                      <span className="inline-block text-[8.5px] sm:text-[10px] font-nav uppercase tracking-wider text-[#8C6D2B] bg-[#F4F0E7] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded font-semibold border border-[#C6A15B]/20 w-fit">
                        {svc.tag}
                      </span>
                    </div>

                    <h4 className="text-sm sm:text-lg md:text-xl font-serif font-bold text-[#20242B] mb-1.5 sm:mb-3 group-hover:text-[#8C6D2B] transition-colors leading-snug">
                      {svc.title}
                    </h4>

                    <p className="text-[11px] sm:text-xs text-[#5E6A7D] leading-relaxed mb-3 sm:mb-6 line-clamp-3 sm:line-clamp-none">
                      {svc.desc}
                    </p>

                    {/* Bullet Points */}
                    <div className="space-y-1.5 sm:space-y-2.5 border-t border-stone-200 pt-2.5 sm:pt-4">
                      {svc.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-[#4A5568]">
                          <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#C6A15B] shrink-0 mt-0.5" />
                          <span className="leading-tight sm:leading-normal">{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Link */}
                  <div className="pt-3 sm:pt-6 mt-3 sm:mt-6 border-t border-stone-100">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold text-[#8C6D2B] group-hover:text-[#20242B] transition-colors font-nav"
                    >
                      <span>Inquire Facility</span>
                      <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SECTION 4: LEADERSHIP / ADVISORY PREVIEW - RICH MIDNIGHT CHARCOAL (#111827 / #0B132B) */}
      <section className="py-20 bg-[#111827] text-white border-b border-[#C6A15B]/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-[#C6A15B] font-semibold font-nav">
                Institutional Pedigree
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                Led by Veteran Chartered Accountants & Corporate Finance Executives
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                SUPR Financing Services was founded on a simple truth: Indian businesses don't lack potential—they lack structured representation before credit underwriting committees.
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Our partners have led corporate finance and multi-crore Capex desks inside top enterprises like <span className="text-white">Vedanta, PepsiCo, Asian Paints, Mondelez, and OLA Electric</span>, combined with four decades of hands-on MSME ground reality.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-xs font-semibold uppercase tracking-wider bg-[#1F2937] hover:bg-[#374151] text-white border border-[#C6A15B]/40 transition-colors font-nav"
                >
                  <span>Read Full Executive Biographies</span>
                  <ArrowRight className="w-4 h-4 text-[#C6A15B]" />
                </Link>
              </div>
            </div>

            {/* Right 3-Person Snapshot Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              {/* Leader 1: Aditya Rawat */}
              <div className="bg-[#1F2937] rounded-xl p-5 border border-white/10 flex flex-col items-center text-center hover:border-[#C6A15B]/50 transition-all shadow-lg">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#C6A15B] mb-4 relative shadow-lg">
                  <Image 
                    src="/team/aditya.jpg" 
                    alt="Mr. Aditya Rawat, FCA"
                    fill
                    className="object-cover"
                  />
                </div>
                <h4 className="text-base font-serif font-bold text-white">Mr. Aditya Rawat</h4>
                <p className="text-[11px] text-[#C6A15B] font-medium uppercase tracking-wider mt-0.5 font-nav">FCA | 40+ Yrs Exp</p>
                <p className="text-xs text-slate-400 mt-2 line-clamp-3">
                  Veteran CA bridging corporate finance with real-world MSME ground operations.
                </p>
              </div>

              {/* Leader 2: Prateek Khendelwal */}
              <div className="bg-[#1F2937] rounded-xl p-5 border border-white/10 flex flex-col items-center text-center hover:border-[#C6A15B]/50 transition-all shadow-lg">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#C6A15B] mb-4 relative shadow-lg">
                  <Image 
                    src="/team/prateek.jpg" 
                    alt="Prateek Khendelwal, CA"
                    fill
                    className="object-cover"
                  />
                </div>
                <h4 className="text-base font-serif font-bold text-white">Prateek Khendelwal</h4>
                <p className="text-[11px] text-[#C6A15B] font-medium uppercase tracking-wider mt-0.5 font-nav">CA | 18+ Yrs Exp</p>
                <p className="text-xs text-slate-400 mt-2 line-clamp-3">
                  Ex-Director OLA Electric, Vedanta, PepsiCo. Debt Syndication & Structured Credit.
                </p>
              </div>

              {/* Leader 3: Surbhi Rawat */}
              <div className="bg-[#1F2937] rounded-xl p-5 border border-white/10 flex flex-col items-center text-center hover:border-[#C6A15B]/50 transition-all shadow-lg">
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#C6A15B] mb-4 relative shadow-lg">
                  <Image 
                    src="/team/surbhi.jpg" 
                    alt="Mrs. Surbhi Rawat"
                    fill
                    className="object-cover"
                  />
                </div>
                <h4 className="text-base font-serif font-bold text-white">Mrs. Surbhi Rawat</h4>
                <p className="text-[11px] text-[#C6A15B] font-medium uppercase tracking-wider mt-0.5 font-nav">CA Finalist</p>
                <p className="text-xs text-slate-400 mt-2 line-clamp-3">
                  Credit underwriting, CMA preparation, and banking sanction query resolution.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* SECTION 5: CALL TO ACTION CONVERSION BAR - WARM IVORY ACCENT (#EDE8DC) */}
      <section className="py-16 bg-[#EDE8DC] text-[#20242B] border-t border-[#D9D1C0] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#20242B]">
            Ready to Structure Your Debt Requirement with Confidence?
          </h2>
          <p className="text-sm sm:text-base text-[#4A5568]">
            Send us your borrowing requirement. Our team will review your financial profile and formulate a tailored credit strategy before approaching lenders.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 font-nav">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#D4AF37] to-[#C6A15B] text-[#111827] shadow-xl shadow-[#C6A15B]/25 hover:brightness-105 transition-all"
            >
              <span>Connect with an Advisor</span>
              <ArrowRight className="w-4 h-4 text-[#111827]" />
            </Link>
            <a
              href="tel:+919818596803"
              className="inline-flex items-center gap-2 text-sm text-[#20242B] hover:text-[#8C6D2B] font-semibold px-6 py-3.5"
            >
              <PhoneCall className="w-4 h-4 text-[#C6A15B]" />
              <span>Direct Hotline: +91 98185 96803</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
