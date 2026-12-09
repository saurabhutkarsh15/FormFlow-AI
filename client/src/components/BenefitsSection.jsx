import SectionHeading from './SectionHeading';
import FeatureCard from './FeatureCard';

const BENEFITS = [
  {
    title: 'Seconds Instead of Hours',
    description:
      'Go from a rough idea to a complete, well-structured form without clicking through dozens of settings menus.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
      </svg>
    ),
  },
  {
    title: 'Smart Field Selection',
    description:
      'Automatically chooses dropdowns, checkboxes, dates, or email inputs based on the context of your prompt.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l3 3L22 4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    title: 'Clean, Minimal Experience',
    description:
      'Every generated form is mobile-friendly, accessible, and distraction-free so more people finish filling it out.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01" />
      </svg>
    ),
  },
  {
    title: 'Flexible Customization',
    description:
      'Edit labels, reorder fields, or adjust required options at any time while keeping a consistent design.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
      </svg>
    ),
  },
];

/**
 * Benefits section highlighting key advantages of building forms with FormFlow AI.
 */
export default function BenefitsSection() {
  return (
    <section id="benefits" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Benefits"
          title="Built for teams and solo builders"
          description="Everything you need to launch polished forms quickly, without the clutter of legacy form builders."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {BENEFITS.map((benefit) => (
            <FeatureCard
              key={benefit.title}
              title={benefit.title}
              description={benefit.description}
              icon={benefit.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
