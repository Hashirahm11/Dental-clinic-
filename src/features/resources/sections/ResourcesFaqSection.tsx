import { useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { PATIENT_RESOURCE_FAQS } from '@/src/data/resources';
import { cn } from '@/src/shared/lib/cn';
import { handleTabListKeyDown } from '@/src/shared/lib/tabNavigation';
import { FAQAccordion } from '@/src/shared/ui/FAQAccordion';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { filterFaqs } from '../faqFilter';

const FAQ_CATEGORIES = [
  'All',
  'First Visit',
  'Comfort & Anxiety',
  'Treatments',
  'Billing & Scheduling',
] as const;

export function ResourcesFaqSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const filteredFaqs = useMemo(
    () => filterFaqs(PATIENT_RESOURCE_FAQS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  return (
    <section id="faqs" className="py-16 lg:py-24 bg-surface-elevated border-b border-border">
      <div className="container-narrow">
        <SectionHeading
          align="center"
          kicker="Knowledge Base"
          title="Frequently Asked Questions"
          description="Filter by topic or search keywords such as whitening, consultation, anxiety, or billing."
          className="mb-8"
        />

        <div className="space-y-5 mb-8">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2"
            />
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <input
              id="faq-search"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search patient questions (e.g., whitening, consultation, scheduling)..."
              className="w-full h-12 pl-11 pr-4 rounded-[var(--radius-md)] border border-border-strong bg-surface/60 focus:bg-surface-elevated focus:border-accent text-[15px] text-foreground transition-colors duration-[var(--duration-fast)]"
            />
          </div>

          <div role="tablist" aria-label="FAQ categories" className="flex flex-wrap items-center gap-2">
            {FAQ_CATEGORIES.map((category, index) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedCategory(category)}
                  onKeyDown={(event) =>
                    handleTabListKeyDown(
                      event,
                      index,
                      FAQ_CATEGORIES.length,
                      (nextIdx) => setSelectedCategory(FAQ_CATEGORIES[nextIdx]),
                      (nextIdx) => tabRefs.current[nextIdx]?.focus()
                    )
                  }
                  className={cn(
                    'px-3.5 py-2 rounded-[var(--radius-sm)] text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-[var(--duration-fast)] cursor-pointer',
                    active
                      ? 'bg-accent text-white'
                      : 'bg-surface text-foreground border border-border hover:border-accent'
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <FAQAccordion items={filteredFaqs} />
      </div>
    </section>
  );
}
