/**
 * Reusable benefit/feature card with icon, title, and concise description.
 */
export default function FeatureCard({ title, description, icon }) {
  return (
    <article className="rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:border-indigo-200 hover:shadow-md">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-indigo-600">
        {icon}
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
    </article>
  );
}
