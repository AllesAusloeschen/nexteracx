import type { Metadata } from "next";
import Image from "next/image";
import ClosingCTA from "../components/ClosingCTA";
import SectionHeading from "../components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "NextEraCX helps DTC, CPG, subscription, and B2B SaaS companies move to proactive, automated, and personal customer experience.",
  openGraph: {
    title: "About | NextEraCX",
    description:
      "We built CX the old way. Now we make AI earn its place.",
    url: "https://nexteracx.co/about",
  },
};

const story = [
  <>We&apos;re passionate about helping companies succeed with their customers. We&apos;ve spent years inside support operations for DTC, CPG, and subscription brands and B2B SaaS companies: help desks, knowledge bases, QA programs, outsourced teams, subscription flows, and the reporting leadership relies on. We know what breaks at scale and what holds.</>,
  <>Today we build with AI hands-on, and we hold it to a simple rule: nothing reaches a customer until it passes a test of the hard cases.</>,
  <>NextEraCX exists to help companies move to the next era of customer experience, proactive, automated, and personal, without losing the human side that keeps customers loyal.</>,
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <p className="text-teal-on-navy text-sm font-semibold uppercase tracking-wider mb-4">
              About
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              We built CX the old way. Now we make AI earn its place.
            </h1>
          </div>
        </div>
      </section>

      {/* Who you'll work with */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-5xl px-6 lg:px-8 py-20 md:py-24">
          <SectionHeading title="Who you'll work with" />
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <Image
              src="/mathias-dorr.jpg"
              alt="Mathias Dorr, founder of Next Era CX"
              width={800}
              height={800}
              sizes="288px"
              className="w-56 md:w-72 h-auto flex-shrink-0 rounded-xl border border-gray-200"
            />
            <p className="text-gray-600 text-lg leading-relaxed">
              I&apos;m Mathias Dorr, founder of Next Era CX. I&apos;ve spent
              about 10 years building customer experience operations for consumer
              brands and SaaS companies, from help desk and automation to
              fulfillment and executive reporting. I started Next Era CX because
              support can&apos;t fix what the rest of the business keeps
              breaking. When you hire us, you work directly with me.
            </p>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 py-20 md:py-24 space-y-5 text-gray-600 text-lg leading-relaxed">
          {story.map((paragraph, j) => (
            <p key={j}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 lg:px-8 py-20 md:py-24">
          <SectionHeading
            label="Approach"
            title="How we work."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border-t-2 border-teal pt-6">
              <h3 className="text-lg font-semibold text-navy mb-2">
                Foundations first
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                AI only amplifies what&apos;s underneath it. Clean knowledge and
                clear rules come before automation.
              </p>
            </div>
            <div className="border-t-2 border-teal pt-6">
              <h3 className="text-lg font-semibold text-navy mb-2">
                Design the handoff
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The moment AI steps aside is where customers decide whether to
                trust you.
              </p>
            </div>
            <div className="border-t-2 border-teal pt-6">
              <h3 className="text-lg font-semibold text-navy mb-2">
                Test, don&apos;t trust
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Measure whether answers were right, not just whether they were
                sent.
              </p>
            </div>
            <div className="border-t-2 border-teal pt-6">
              <h3 className="text-lg font-semibold text-navy mb-2">
                Get ahead of the customer
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                The best experience is the one where they never have to ask.
                What customers tell support should reach the teams that can fix
                it, so the same question doesn&apos;t come twice.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ClosingCTA />
    </>
  );
}
