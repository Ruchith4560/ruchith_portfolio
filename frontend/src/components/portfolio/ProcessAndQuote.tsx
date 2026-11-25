import React from 'react';

export const ProcessAndQuote: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'Deconstruct requirements, domain constraints, and user workflows.',
    },
    {
      num: '02',
      title: 'Plan',
      desc: 'Define normalized database schemas, API contracts, and system scope.',
    },
    {
      num: '03',
      title: 'Design',
      desc: 'Craft accessible interfaces, clear visual hierarchy, and component state.',
    },
    {
      num: '04',
      title: 'Develop',
      desc: 'Write clean, type-safe backend services and responsive React modules.',
    },
    {
      num: '05',
      title: 'Deploy',
      desc: 'Verify tests, containerize with Docker, and ship production releases.',
    },
  ];

  return (
    <>
      {/* #process: 5-Column Horizontal Connected Timeline */}
      <section
        id="process"
        className="py-24 bg-white dark:bg-[#080808] text-slate-900 dark:text-white border-t border-slate-200 dark:border-[#292929] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14">
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-wide text-slate-900 dark:text-white">
              How I work
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A0A0A0] mt-2">
              A structured 5-stage engineering workflow from initial discovery to production deployment.
            </p>
          </div>

          <div className="relative">
            {/* Continuous Horizontal Amber Connector Line behind step numerals on desktop */}
            <div className="hidden md:block absolute top-7 left-[10%] right-[10%] border-t border-[#F59E0B]/70 z-0"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 relative z-10">
              {steps.map((step) => (
                <div key={step.num} className="space-y-3 text-left md:text-center">
                  <div className="inline-block px-3 bg-white dark:bg-[#080808] transition-colors">
                    <span className="font-display text-5xl text-[#F59E0B] leading-none">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-display text-xl uppercase tracking-wide text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A0A0A0] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* #quote: Full-Bleed Burnt-Amber Gradient Banner */}
      <section
        id="quote"
        className="relative py-24 sm:py-32 overflow-hidden bg-gradient-to-br from-[#78350F] via-[#B45309] to-[#F59E0B] text-white"
      >
        {/* Oversized Translucent Quotation Mark Watermark */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 font-display text-[360px] sm:text-[500px] leading-none text-white/10 select-none pointer-events-none">
          &ldquo;
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-5">
          <blockquote className="font-display text-3xl sm:text-5xl md:text-6xl uppercase tracking-wide leading-[1.08] text-white">
            Software matters most when someone is counting on it to work cleanly, securely, and reliably.
          </blockquote>
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-amber-100/90">
            &mdash; Ruchith Macha
          </p>
        </div>
      </section>
    </>
  );
};
