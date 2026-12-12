export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  items: FaqItem[];
  title?: string;
  headingId?: string;
}

export default function FaqSection({
  items,
  title = "Frequently Asked Questions",
  headingId = "faq-heading",
}: FaqSectionProps) {
  return (
    <section className="mt-10 border-t border-stone-200 pt-8" aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="text-base font-semibold text-stone-900"
      >
        {title}
      </h2>

      <div className="mt-4 divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white">
        {items.map((item, index) => (
          <details
            key={index}
            className="group px-4 py-3.5 sm:px-5 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer items-start justify-between text-left text-sm font-medium text-stone-900 transition-colors hover:text-stone-700 focus:outline-none">
              <span>{item.question}</span>
              <span className="ml-3 font-mono text-base text-stone-400 transition-transform duration-200 group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-stone-600">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
