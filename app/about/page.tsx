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
  Sparkles,
  ChevronRight,
  Network,
  MapPin
} from "lucide-react";

export const metadata = {
  title: "About Us & Leadership | SUPR Financing Services",
  description: "Meet the executive team behind SUPR Financing Services: Mr. Aditya Rawat and Mrs. Surbhi Rawat. Combining 40+ years of senior banking pedigree and specialized MSME credit advisory.",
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
    <div className="bg-[#FAF6EE] text-[#1F242E] min-h-screen">
      
      {/* HEADER SECTION */}
      <section className="relative pt-12 pb-14 md:pt-20 md:pb-20 bg-gradient-to-b from-[#F7F1E5] via-[#FAF6EE] to-[#FAF6EE] border-b border-[#E8DFCE] overflow-hidden">
        {/* Soft Golden Ambient Orbs & Arcs */}
        <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-[#D6B265]/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-8 left-8 w-96 h-48 border-t border-[#D6B265]/25 rounded-tl-[120px] pointer-events-none hidden md:block" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-[#D6B265]/40 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8F6B1D] shadow-sm mb-5">
            <Award className="w-3.5 h-3.5 text-[#B88728]" />
            <span>Institutional Leadership & Pedigree</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-[#1F242E] tracking-normal max-w-4xl mx-auto leading-[1.3] sm:leading-[1.26]">
            Bridging the Divide Between <span className="text-[#B88728]">MSME Ambition</span> & Lender Scrutiny
          </h1>

          <div className="w-14 h-[2px] bg-[#D6B265] mx-auto mt-5 mb-5 rounded-full" />

          <p className="text-sm sm:text-base text-[#4F5765] max-w-3xl mx-auto leading-relaxed">
            SUPR Financing Services was founded on the conviction that worthy enterprises should never fail to scale due to lack of structured debt capital. We bring institutional discipline, senior banking rigor, and deep MSME empathy to every transaction.
          </p>
        </div>
        {/* NATIONWIDE PARTNER CA NETWORK SHOWCASE */}
        <div className="bg-gradient-to-br from-[#FAF6EE] to-[#F4ECE0] rounded-2xl p-6 sm:p-10 border border-[#D6B265]/50 shadow-md relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#D6B265]/30 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D6B265]/40 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F6B1D] mb-2">
                <Network className="w-3.5 h-3.5 text-[#B88728]" />
                <span>Pan-India Collaboration</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1F242E] tracking-normal">
                Nationwide Advisory Network &amp; CA Partnerships
              </h3>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#8F6B1D] bg-white/80 px-3.5 py-1.5 rounded-lg border border-[#D6B265]/30">
              <MapPin className="w-3.5 h-3.5 text-[#B88728]" />
              <span>Active Collaborations Across All Major Indian Hubs</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#4F5765] leading-relaxed mb-6">
            Beyond our central advisory desk in Gurugram, SUPR Financing Services actively collaborates with an extensive network of practicing Chartered Accountants and finance professionals across India. By partnering with regional CAs, we blend on-the-ground industrial reality with institutional credit packaging—delivering seamless syndication, swift sanction query resolution, and trusted local representation nationwide.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#1F242E] mb-1">Local Industrial Intelligence</p>
              <p className="text-[#5C6475] leading-relaxed">Direct pulse on regional MSME clusters, manufacturing belts, and trade corridors across India.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#1F242E] mb-1">Centralized Debt Structuring</p>
              <p className="text-[#5C6475] leading-relaxed">Institutional CMA preparation, ratio modeling, and committee-ready credit presentations.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#1F242E] mb-1">Seamless Borrower Experience</p>
              <p className="text-[#5C6475] leading-relaxed">Clients receive trusted advisory from their primary accountants alongside our institutional banking reach.</p>
            </div>
          </div>
        </div>

      </section>

      {/* CORE LEADERSHIP DETAILED PROFILES */}
      <section className="py-14 sm:py-20 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        
        {/* LEADER 1: ADITYA RAWAT */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 md:p-12 border border-[#D6B265]/40 shadow-xl shadow-[#D6B265]/10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-2xl overflow-hidden border-2 border-[#D6B265] shadow-xl">
                <Image
                  src="/team/aditya.jpg"
                  alt="Mr. Aditya Rawat, FCA"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-serif font-bold text-[#1F242E]">Mr. Aditya Rawat</h3>
                <p className="text-sm text-[#B88728] font-bold mt-0.5">FCA | Partner</p>
                <div className="mt-2 inline-block bg-[#FAF6EE] text-[#8F6B1D] text-xs px-3.5 py-1 rounded-full border border-[#D6B265]/40 font-semibold tracking-wide">
                  40+ Years Industry Experience
                </div>
              </div>
            </div>

            {/* Profile Narrative Column */}
            <div className="lg:col-span-8 space-y-4">
              <div className="border-b border-[#E8DFCE] pb-4">
                <h4 className="text-lg sm:text-xl font-serif font-bold text-[#1F242E]">
                  Veteran Chartered Accountant | 40+ Years in Industry, Large Corporates & MSME Finance
                </h4>
                <p className="text-xs uppercase tracking-wider text-[#B88728] mt-1.5 font-bold">
                  Manufacturing, Trading & Service Ecosystems Expert
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#4F5765] leading-relaxed">
                With over four decades of hands-on industry experience, Aditya is a seasoned Chartered Accountant known for bridging the gap between high-level corporate finance and ground-level industrial realities. Having worked closely with large enterprises as well as hundreds of MSMEs across India, he brings a rare combination of institutional rigour and practical view to every mandate.
              </p>

              <p className="text-xs sm:text-sm text-[#5C6475] leading-relaxed">
                Over the years, Aditya has partnered with corporate clients on complex financial structuring, governance, compliance, and strategic growth—giving him a clear view of what banks, institutions, and large supply chains expect. He has a deep, practical grasp of why good MSMEs struggle to secure business loans and how to fix those bottlenecks before a file even reaches a lender. Respected for his steady judgment, straight talk, and ability to build trust on both sides of the table.
              </p>

              {/* Core Strengths */}
              <div className="pt-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#1F242E] mb-3 flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#B88728]" />
                  <span>Core Strengths & Advisory Depth</span>
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#4F5765]">
                  <div className="flex items-start gap-2 bg-[#FAF6EE] p-3 rounded-lg border border-[#E8DFCE]">
                    <CheckCircle2 className="w-4 h-4 text-[#B88728] shrink-0 mt-0.5" />
                    <span><strong className="text-[#1F242E]">40+ Years Industry Pedigree:</strong> Deep operational understanding across manufacturing and supply chains.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#FAF6EE] p-3 rounded-lg border border-[#E8DFCE]">
                    <CheckCircle2 className="w-4 h-4 text-[#B88728] shrink-0 mt-0.5" />
                    <span><strong className="text-[#1F242E]">Corporate Exposure:</strong> Structured finance governance and high-stakes stakeholder expectations.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#FAF6EE] p-3 rounded-lg border border-[#E8DFCE]">
                    <CheckCircle2 className="w-4 h-4 text-[#B88728] shrink-0 mt-0.5" />
                    <span><strong className="text-[#1F242E]">MSME Credit Advisory:</strong> Deep grasp of working capital dynamics, receivables, and loan readiness.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#FAF6EE] p-3 rounded-lg border border-[#E8DFCE]">
                    <CheckCircle2 className="w-4 h-4 text-[#B88728] shrink-0 mt-0.5" />
                    <span><strong className="text-[#1F242E]">Stakeholder Alignment:</strong> Speaks the language of business owners while satisfying bank scrutiny.</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* LEADER 2: SURBHI RAWAT */}
        <div className="bg-white rounded-2xl p-6 sm:p-10 md:p-12 border border-[#D6B265]/40 shadow-xl shadow-[#D6B265]/10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Image Column */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-2xl overflow-hidden border-2 border-[#D6B265] shadow-xl">
                <Image
                  src="/team/surbhi.jpg"
                  alt="Mrs. Surbhi Rawat"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-serif font-bold text-[#1F242E]">Mrs. Surbhi Rawat</h3>
                <p className="text-sm text-[#B88728] font-bold mt-0.5">CA Finalist</p>
                <div className="mt-2 inline-block bg-[#FAF6EE] text-[#8F6B1D] text-xs px-3.5 py-1 rounded-full border border-[#D6B265]/40 font-semibold tracking-wide">
                  MSME Advisory & Credit Assessment
                </div>
              </div>
            </div>

            {/* Profile Narrative Column */}
            <div className="lg:col-span-8 space-y-4">
              <div className="border-b border-[#E8DFCE] pb-4">
                <h4 className="text-lg sm:text-xl font-serif font-bold text-[#1F242E]">
                  CA Finalist | MSME Advisory, Credit Assessment & Debt Execution
                </h4>
                <p className="text-xs uppercase tracking-wider text-[#B88728] mt-1.5 font-bold">
                  CMA Data Analysis, Banking Query Resolution & Compliance
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#4F5765] leading-relaxed">
                Mrs. Surbhi Rawat is a CA Finalist with strong hands-on experience in working with MSME clients and deep practical exposure to credit underwriting and debt execution. Having worked closely with business owners across growth and transition phases, she brings sharp financial rigour, documentation precision, and a strong grasp of what lenders look for when evaluating credit proposals.
              </p>

              <p className="text-xs sm:text-sm text-[#5C6475] leading-relaxed">
                Her core strength lies in credit assessment, financial analysis, and deal packaging. From reviewing historical financials, GST and banking data, and cash-flow projections to preparing CMA data, credit notes, and lender-ready proposals, Surbhi ensures that client files are thorough, transparent, and positioned to withstand credit scrutiny. She actively coordinates with relationship managers and credit teams across banks and NBFCs to drive smooth query resolution and timely sanctions.
              </p>

              {/* Core Strengths */}
              <div className="pt-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#1F242E] mb-3 flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-[#B88728]" />
                  <span>Core Strengths & Advisory Depth</span>
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#4F5765]">
                  <div className="flex items-start gap-2 bg-[#FAF6EE] p-3 rounded-lg border border-[#E8DFCE]">
                    <CheckCircle2 className="w-4 h-4 text-[#B88728] shrink-0 mt-0.5" />
                    <span><strong className="text-[#1F242E]">MSME Client Advisory:</strong> Deep handling of diverse MSME clients and streamlining financial reporting.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#FAF6EE] p-3 rounded-lg border border-[#E8DFCE]">
                    <CheckCircle2 className="w-4 h-4 text-[#B88728] shrink-0 mt-0.5" />
                    <span><strong className="text-[#1F242E]">Credit Underwriting & CMA:</strong> CMA preparation, GST/banking reconciliation and cash-flow evaluations.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#FAF6EE] p-3 rounded-lg border border-[#E8DFCE]">
                    <CheckCircle2 className="w-4 h-4 text-[#B88728] shrink-0 mt-0.5" />
                    <span><strong className="text-[#1F242E]">End-to-End Execution:</strong> Lender-ready credit proposals and hands-on coordination through sanction and disbursement.</span>
                  </div>
                  <div className="flex items-start gap-2 bg-[#FAF6EE] p-3 rounded-lg border border-[#E8DFCE]">
                    <CheckCircle2 className="w-4 h-4 text-[#B88728] shrink-0 mt-0.5" />
                    <span><strong className="text-[#1F242E]">Audit-Ready Documentation:</strong> Clean compliance and taxation standards that eliminate bank query delays.</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* NATIONWIDE PARTNER CA NETWORK SHOWCASE */}
        <div className="bg-gradient-to-br from-[#FAF6EE] to-[#F4ECE0] rounded-2xl p-6 sm:p-10 border border-[#D6B265]/50 shadow-md relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#D6B265]/30 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D6B265]/40 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F6B1D] mb-2">
                <Network className="w-3.5 h-3.5 text-[#B88728]" />
                <span>Pan-India Collaboration</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1F242E] tracking-normal">
                Nationwide Advisory Network &amp; CA Partnerships
              </h3>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#8F6B1D] bg-white/80 px-3.5 py-1.5 rounded-lg border border-[#D6B265]/30">
              <MapPin className="w-3.5 h-3.5 text-[#B88728]" />
              <span>Active Collaborations Across All Major Indian Hubs</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#4F5765] leading-relaxed mb-6">
            Beyond our central advisory desk in Gurugram, SUPR Financing Services actively collaborates with an extensive network of practicing Chartered Accountants and finance professionals across India. By partnering with regional CAs, we blend on-the-ground industrial reality with institutional credit packaging—delivering seamless syndication, swift sanction query resolution, and trusted local representation nationwide.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#1F242E] mb-1">Local Industrial Intelligence</p>
              <p className="text-[#5C6475] leading-relaxed">Direct pulse on regional MSME clusters, manufacturing belts, and trade corridors across India.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#1F242E] mb-1">Centralized Debt Structuring</p>
              <p className="text-[#5C6475] leading-relaxed">Institutional CMA preparation, ratio modeling, and committee-ready credit presentations.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#1F242E] mb-1">Seamless Borrower Experience</p>
              <p className="text-[#5C6475] leading-relaxed">Clients receive trusted advisory from their primary accountants alongside our institutional banking reach.</p>
            </div>
          </div>
        </div>

      </section>

      {/* DEAL EXECUTION ROADMAP */}
      <section className="py-16 sm:py-20 bg-[#F7F1E5] border-t border-[#E8DFCE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="text-xs uppercase tracking-[0.22em] text-[#8F6B1D] font-bold">
              Execution Methodology
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#1F242E] tracking-normal leading-[1.32] sm:leading-[1.28]">
              How We Turn Complex Files into Sanctioned Capital
            </h2>
            <div className="w-12 h-[2px] bg-[#D6B265] mx-auto mt-2 mb-3 rounded-full" />
            <p className="text-xs sm:text-sm text-[#5C6475]">
              A transparent, 4-stage debt advisory framework designed to withstand institutional scrutiny.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((st, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-xl p-6 border border-[#E8DFCE] hover:border-[#D6B265] hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-3xl font-serif font-bold text-[#D6B265] mb-3 block">
                    {st.num}
                  </span>
                  <h3 className="text-base font-serif font-bold text-[#1F242E] mb-2">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#5C6475] leading-relaxed">
                    {st.desc}
                  </p>
                </div>
                <div className="mt-6 pt-3.5 border-t border-[#FAF6EE] flex items-center justify-between text-[11px] font-bold text-[#8F6B1D]">
                  <span>STAGE {st.num}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#B88728]" />
                </div>
              </div>
            ))}
          </div>

          {/* CTA Link matching mustard gold button */}
          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-lg text-xs sm:text-sm font-bold uppercase tracking-wider bg-gradient-to-r from-[#DFB258] via-[#CF9D38] to-[#BC8622] text-[#1A1813] hover:brightness-105 active:scale-[0.99] shadow-lg shadow-[#CF9D38]/25 transition-all"
            >
              <span>Schedule a Confidential Debt Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
        {/* NATIONWIDE PARTNER CA NETWORK SHOWCASE */}
        <div className="bg-gradient-to-br from-[#FAF6EE] to-[#F4ECE0] rounded-2xl p-6 sm:p-10 border border-[#D6B265]/50 shadow-md relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#D6B265]/30 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#D6B265]/40 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8F6B1D] mb-2">
                <Network className="w-3.5 h-3.5 text-[#B88728]" />
                <span>Pan-India Collaboration</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1F242E] tracking-normal">
                Nationwide Advisory Network &amp; CA Partnerships
              </h3>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-[#8F6B1D] bg-white/80 px-3.5 py-1.5 rounded-lg border border-[#D6B265]/30">
              <MapPin className="w-3.5 h-3.5 text-[#B88728]" />
              <span>Active Collaborations Across All Major Indian Hubs</span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#4F5765] leading-relaxed mb-6">
            Beyond our central advisory desk in Gurugram, SUPR Financing Services actively collaborates with an extensive network of practicing Chartered Accountants and finance professionals across India. By partnering with regional CAs, we blend on-the-ground industrial reality with institutional credit packaging—delivering seamless syndication, swift sanction query resolution, and trusted local representation nationwide.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#1F242E] mb-1">Local Industrial Intelligence</p>
              <p className="text-[#5C6475] leading-relaxed">Direct pulse on regional MSME clusters, manufacturing belts, and trade corridors across India.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#1F242E] mb-1">Centralized Debt Structuring</p>
              <p className="text-[#5C6475] leading-relaxed">Institutional CMA preparation, ratio modeling, and committee-ready credit presentations.</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E8DFCE] shadow-xs">
              <p className="font-bold text-[#1F242E] mb-1">Seamless Borrower Experience</p>
              <p className="text-[#5C6475] leading-relaxed">Clients receive trusted advisory from their primary accountants alongside our institutional banking reach.</p>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
}
