import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { FAQItem } from '@/src/data/services';

export interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenId?: string;
}

export function FAQAccordion({ items, defaultOpenId }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  if (items.length === 0) {
    return (
      <div className="rounded-[var(--radius-md)] border border-border bg-surface-elevated p-8 text-center text-muted">
        No matching questions found. Try clearing your search filter or contacting our team directly.
      </div>
    );
  }

  return (
    <div className="divide-y divide-border border border-border bg-surface-elevated rounded-[var(--radius-md)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="px-6 py-1">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              id={`faq-trigger-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full py-5 flex items-start justify-between gap-4 text-left cursor-pointer group"
            >
              <span className="font-display text-[18px] md:text-[19px] font-medium text-foreground group-hover:text-accent transition-colors duration-[var(--duration-fast)]">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="mt-0.5 w-8 h-8 rounded-[var(--radius-sm)] border border-border flex items-center justify-center shrink-0 text-accent group-hover:bg-surface-sage transition-colors duration-[var(--duration-fast)]"
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                aria-labelledby={`faq-trigger-${item.id}`}
                className="pb-6 pr-10 text-[15.5px] leading-[1.7] text-muted"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
