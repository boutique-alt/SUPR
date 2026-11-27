import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Award, 
  ShieldCheck, 
  Briefcase, 
  TrendingUp, 
  CheckCircle2, 
  FileCheck, 
  Building, 
  ArrowRight,
  Target,
  Sparkles
} from "lucide-react";

export const metadata = {
  title: "About Us & Leadership | SUPR Financing Services",
  description: "Meet the executive team behind SUPR Financing Services: Mr. Aditya Rawat, Prateek Khendelwal, and Mrs. Surbhi Rawat. Combining 40+ years of institutional corporate finance and MSME credit advisory.",
};

export default function AboutPage() {
  const steps = [
    {
      num: "01",
      title: "Credit Diagnostic & Financial Hygiene",
      desc: "We analyze historical balance sheets, GST filings, bank statements, and current debt schedules to identify bottlenecks before approaching lenders."
    },
    {
      num: "02",
      title: "CMA & Bankable Information Memorandum",
      desc: "Translating your operational business reality into institutional-grade CMA data, cash-flow models, and risk-mitigated credit narratives."
    },
    {
      num: "03",
      title: "Targeted Lender Placement",
      desc: "Matching your proposal with the right credit mandate across PSU Banks, Private Banks, NBFCs, or specialized AIF debt desks."
    },
    {
      num: "04",
      title: "Sanction Query Resolution to Disbursement",
      desc: "Direct coordination with Bank Relationship Managers and Credit Risk Committees to swiftly clear compliance queries and release capital."
    }
  ];

  return (
    <div className="bg-[#080E1E] text-slate-100">
      
      {/* HEADER SECTION */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 bg-gradient-to-b from-[#0B1528] to-[#080E1E] border-b border-white/10 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13223D] border border-[#C5A059]/30 text-xs uppercase tracking-widest text-[#DFC688] mb-6">
            <Award className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Institutional Leadership & Pedigree</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight max-w-4xl mx-auto leading-tight">
            Bridging the Divide Between <span className="gold-gradient-text">MSME Ambition</span> & Lender Scrutiny
          </h1>

          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            SUPR Financing Services was founded on the conviction that worthy enterprises should never fail to scale due to lack of structured debt capital. We bring institutional discipline, blue-chip corporate finance rigor, and deep MSME empathy to every transaction.
          </p>
        </div>
      </section>

      {/* CORE LEADERSHIP DETAILED PROFILES */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* LEADER 1: ADITYA RAWAT */}
        <div className="bg-gradient-to-br from-[#0B1528] to-[#080E1E] rounded-2xl p-8 sm:p-12 border border-[#C5A059]/30 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-2 border-[#C5A059] shadow-2xl gold-border-glow">
                <Image
                  src="/team/aditya.jpg"
                  alt="Mr. Aditya Rawat, FCA"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-serif font-bold text-white">Mr. Aditya Rawat</h3>
                <p className="text-sm text-[#DFC688] font-semibold mt-0.5">FCA | Partner</p>
                <div className="mt-2 inline-block bg-[#13223D] text-[#C5A059] text-xs px-3 py-1 rounded-full border border-[#C5A059]/20 font-mono">
                  40+ Years Industry Experience
                </div>
              </div>
            </div>

            {/* Profile Narrative Column */}
            <div className="lg:col-span-8 space-y-5">
              <div className="border-b border-white/10 pb-4">
                <h4 className="text-lg font-serif font-bold text-white">
                  Veteran Chartered Accountant | 40+ Years in Industry, Large Corporates & MSME Finance
                </h4>
                <p className="text-xs uppercase tracking-wider text-[#C5A059] mt-1 font-mono">
                  Manufacturing, Trading & Service Ecosystems Expert
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                With over four decades of hands-on industry experience, Aditya is a seasoned Chartered Accountant known for bridging the gap between high-level corporate finance and ground-level industrial realities. Having worked closely with large enterprises as well as hundreds of MSMEs across India, he brings a rare combination of institutional rigour and practical view to every mandate.
              </p>

              <p className="text-sm text-slate-400 leading-relaxed">
                Over the years, Aditya has partnered with large corporate clients on complex financial structuring, governance, compliance, and strategic growth—giving him a clear view of what banks, institutions, and large supply chains expect. He has a deep, practical grasp of why good MSMEs struggle to secure business loans and how to fix those bottlenecks before a file even reaches a lender. Respected for his steady judgment, straight talk, and ability to build trust on both sides of the table.
              </p>

              {/* Core Strengths */}
              <div className="pt-2">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#C5A059]" />
                  <span>Core Strengths & Advisory Depth</span>
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>40+ Years Industry Pedigree:</strong> Deep operational understanding across manufacturing and supply chains.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>Large Corporate Exposure:</strong> Structured finance governance and high-stakes stakeholder expectations.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>MSME Credit Advisory:</strong> Deep grasp of working capital dynamics, receivables, and loan readiness.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>Stakeholder Alignment:</strong> Speaks the language of business owners while satisfying bank scrutiny.</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* LEADER 2: PRATEEK KHENDELWAL */}
        <div className="bg-gradient-to-br from-[#0B1528] to-[#080E1E] rounded-2xl p-8 sm:p-12 border border-[#C5A059]/30 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-2 border-[#C5A059] shadow-2xl gold-border-glow">
                <Image
                  src="/team/prateek.jpg"
                  alt="Prateek Khendelwal, CA"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-serif font-bold text-white">Prateek Khendelwal</h3>
                <p className="text-sm text-[#DFC688] font-semibold mt-0.5">CA | Partner</p>
                <div className="mt-2 inline-block bg-[#13223D] text-[#C5A059] text-xs px-3 py-1 rounded-full border border-[#C5A059]/20 font-mono">
                  18+ Years Corporate Finance & Debt
                </div>
              </div>
            </div>

            {/* Profile Narrative Column */}
            <div className="lg:col-span-8 space-y-5">
              <div className="border-b border-white/10 pb-4">
                <h4 className="text-lg font-serif font-bold text-white">
                  Chartered Accountant | 18+ Years in Corporate Finance, Debt Syndication & Structured Credit
                </h4>
                <p className="text-xs uppercase tracking-wider text-[#C5A059] mt-1 font-mono">
                  Ex-Director OLA Electric | Vedanta | PepsiCo | Asian Paints | Mondelez
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                Prateek Khandelwal is a Chartered Accountant with over 18 years of experience across blue-chip corporate finance leadership and debt-focused capital advisory. Having operated on both sides of the table—leading large-scale Capex and supply chain financing inside major enterprises and structuring complex debt transactions as an advisor—he brings institutional discipline and sharp credit execution to every mandate.
              </p>

              <p className="text-sm text-slate-400 leading-relaxed">
                In his advisory practice, Prateek specialises in debt syndication, structured credit, and special-situation financing across large corporates, real estate-backed platforms, NBFCs, and growth-stage enterprises. He has closed bespoke debt solutions across PSU and private banks, NBFCs, AIFs, and private credit funds. Prateek also brings strong execution depth in NCLT / IBC-led distressed debt and special situation mandates.
              </p>

              {/* Core Strengths */}
              <div className="pt-2">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-[#C5A059]" />
                  <span>Core Strengths & Advisory Depth</span>
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>Debt Syndication & Structured Credit:</strong> End-to-end term loans, working capital, and private credit across AIFs/Banks.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>Blue-Chip Corporate Pedigree:</strong> Proven leadership in managing large-scale Capex at Vedanta, PepsiCo & OLA.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>Credit Underwriting & Deal Packaging:</strong> Formulating bankable Information Memoranda (IMs) and financial projections.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>Distressed Debt & NCLT/IBC:</strong> Stressed-asset valuation, resolution structuring, and multi-lender negotiations.</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* LEADER 3: SURBHI RAWAT */}
        <div className="bg-gradient-to-br from-[#0B1528] to-[#080E1E] rounded-2xl p-8 sm:p-12 border border-[#C5A059]/30 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-2 border-[#C5A059] shadow-2xl gold-border-glow">
                <Image
                  src="/team/surbhi.jpg"
                  alt="Mrs. Surbhi Rawat"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-serif font-bold text-white">Mrs. Surbhi Rawat</h3>
                <p className="text-sm text-[#DFC688] font-semibold mt-0.5">CA Finalist</p>
                <div className="mt-2 inline-block bg-[#13223D] text-[#C5A059] text-xs px-3 py-1 rounded-full border border-[#C5A059]/20 font-mono">
                  MSME Advisory & Credit Assessment
                </div>
              </div>
            </div>

            {/* Profile Narrative Column */}
            <div className="lg:col-span-8 space-y-5">
              <div className="border-b border-white/10 pb-4">
                <h4 className="text-lg font-serif font-bold text-white">
                  CA Finalist | MSME Advisory, Credit Assessment & Debt Execution
                </h4>
                <p className="text-xs uppercase tracking-wider text-[#C5A059] mt-1 font-mono">
                  CMA Data Analysis, Banking Query Resolution & Compliance
                </p>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">
                Mrs. Surbhi Rawat is a CA Finalist with strong hands-on experience in working with MSME clients and deep practical exposure to credit underwriting and debt execution. Having worked closely with business owners across growth and transition phases, she brings sharp financial rigour, documentation precision, and a strong grasp of what lenders look for when evaluating credit proposals.
              </p>

              <p className="text-sm text-slate-400 leading-relaxed">
                Her core strength lies in credit assessment, financial analysis, and deal packaging. From reviewing historical financials, GST and banking data, and cash-flow projections to preparing CMA data, credit notes, and lender-ready proposals, Surbhi ensures that client files are thorough, transparent, and positioned to withstand credit scrutiny. She actively coordinates with relationship managers and credit teams across banks and NBFCs to drive smooth query resolution and timely sanctions.
              </p>

              {/* Core Strengths */}
              <div className="pt-2">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-white mb-3 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-[#C5A059]" />
                  <span>Core Strengths & Advisory Depth</span>
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>MSME Client Advisory:</strong> Deep handling of diverse MSME clients and streamlining financial reporting.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>Credit Underwriting & Ratio Analysis:</strong> CMA preparation, GST/banking reconciliation and cash-flow evaluations.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>End-to-End Execution:</strong> Lender-ready credit proposals and hands-on coordination through sanction and disbursement.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#080E1E] p-2.5 rounded border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                    <span><strong>Audit-Ready Documentation:</strong> Clean compliance and taxation standards that eliminate bank query delays.</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </section>

      {/* DEAL EXECUTION ROADMAP */}
      <section className="py-20 bg-[#050914] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold">
              Execution Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              How We Turn Complex Files into Sanctioned Capital
            </h2>
            <p className="text-sm text-slate-400">
              A transparent, 4-stage debt advisory framework designed to withstand institutional scrutiny.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st, idx) => (
              <div 
                key={idx}
                className="bg-[#0B1528] rounded-xl p-6 border border-white/10 relative hover:border-[#C5A059]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-serif font-bold text-[#DFC688]/40 mb-4 block">
                    {st.num}
                  </span>
                  <h3 className="text-base font-serif font-bold text-white mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-[#C5A059]">
                  <span>STAGE {st.num}</span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Link */}
          <div className="mt-16 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-md text-sm font-semibold uppercase tracking-wider bg-gradient-to-r from-[#C5A059] to-[#DFC688] text-[#080E1E] shadow-xl hover:scale-105 transition-all"
            >
              <span>Schedule a Confidential Debt Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
