import SectionHeading from './SectionHeading';
import StepCard from './StepCard';

const STEPS = [
  {
    step: '01',
    title: 'Describe What You Need',
    description:
      'Write a short prompt explaining the purpose of your form, target audience, or questions you want included.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20h9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'AI Structures Every Field',
    description:
      'FormFlow AI automatically picks the right input types, clear labels, placeholders, and validation rules.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 12v3M3 12h3m12 0h3m-2.6-6.4-2.1 2.1m-6.6 6.6-2.1 2.1m0-10.8 2.1 2.1m6.6 6.6 2.1 2.1" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Refine & Publish Instantly',
    description:
      'Review the live preview, tweak any field or wording, and share a responsive form with your users right away.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M22 2 11 13" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m22 2-7 20-4-9-9-4Z" />
      </svg>
    ),
  },
];

/**
 * "How It Works" section walking users through the 3-step AI form workflow.
 */
export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-t border-slate-100 bg-slate-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From idea to live form in three steps"
          description="Skip manual field configuration. Let AI handle the layout and structure while you focus on your questions."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <StepCard
              key={item.step}
              step={item.step}
              title={item.title}
              description={item.description}
              icon={item.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
