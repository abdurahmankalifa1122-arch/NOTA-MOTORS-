import { Award, CheckCircle2, Handshake, ShieldCheck, Wrench } from 'lucide-react';

const VALUE_PILLARS = [
  {
    number: '01',
    title: 'Quality Vehicle Selection',
    description:
      'Carefully curated SUVs, sedans, luxury vehicles, 4x4s, and pickup trucks selected to match everyday and demanding driving needs.',
    icon: ShieldCheck,
  },
  {
    number: '02',
    title: 'Professional Customer Service',
    description:
      'Responsive, attentive consultation from your first inquiry through vehicle viewing, specification guidance, and handover.',
    icon: Handshake,
  },
  {
    number: '03',
    title: 'Reliable Automotive Solutions',
    description:
      'Practical guidance on selecting the right body style, drivetrain, and vehicle configuration for your personal or business requirements.',
    icon: Wrench,
  },
  {
    number: '04',
    title: 'Customer Satisfaction',
    description:
      'A straightforward, respectful buying experience built around clear answers, transparent communication, and attentive follow-through.',
    icon: CheckCircle2,
  },
  {
    number: '05',
    title: 'Trusted Experience',
    description:
      'Dedicated to building lasting confidence with buyers across Ethiopia through dependable service and direct accountability.',
    icon: Award,
  },
];

export function WhyChooseSection() {
  return (
    <section id="services" className="bg-[#102B46] text-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#AEBBC7] mb-3">
              Our Standards
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance] mb-4">
              Why Choose NOTA MOTORS
            </h2>
            <p className="text-sm sm:text-base text-[#DCE5ED] leading-relaxed mb-6">
              Finding the right vehicle requires clear guidance and dependable service. Every interaction at NOTA MOTORS is structured to make vehicle discovery straightforward and reassuring.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#102B46] bg-white hover:bg-[#DCE5ED] rounded-xl transition-colors duration-150 whitespace-nowrap"
            >
              Speak With Our Team
            </a>
          </div>

          {/* Right Structured Pillars Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VALUE_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              const isFullSpan = index === VALUE_PILLARS.length - 1;

              return (
                <div
                  key={pillar.number}
                  className={`p-6 rounded-2xl bg-[#153555] border border-[#AEBBC7]/20 hover:border-[#AEBBC7]/45 transition-colors duration-200 ${
                    isFullSpan ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#102B46] border border-[#AEBBC7]/30 flex items-center justify-center text-[#DCE5ED]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#AEBBC7] tabular-nums">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#DCE5ED]/90 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
