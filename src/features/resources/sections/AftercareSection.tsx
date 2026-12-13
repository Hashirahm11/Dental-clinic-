import { useState } from 'react';
import { AFTERCARE_GUIDES } from '@/src/data/resources';
import { cn } from '@/src/shared/lib/cn';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function AftercareSection() {
  const [activeGuideId, setActiveGuideId] = useState(AFTERCARE_GUIDES[0].id);
  const activeGuide =
    AFTERCARE_GUIDES.find((guide) => guide.id === activeGuideId) ?? AFTERCARE_GUIDES[0];

  return (
    <section id="aftercare" className="py-16 lg:py-24 bg-surface-sage border-y border-border-sage">
      <div className="container-studio">
        <SectionHeading
          kicker="Recovery & Hygiene"
          title="Treatment & Aftercare Resources"
          description="Select an aftercare topic below to review general post-visit habits. Always prioritize instructions provided by your clinician."
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AFTERCARE_GUIDES.map((guide) => {
            const isSelected = guide.id === activeGuide.id;
            return (
              <button
                key={guide.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveGuideId(guide.id)}
                className={cn(
                  'text-left rounded-[var(--radius-md)] overflow-hidden border transition-colors duration-[var(--duration-fast)] cursor-pointer flex flex-col bg-surface-elevated',
                  isSelected
                    ? 'border-accent ring-1 ring-accent'
                    : 'border-border-sage hover:border-accent/60'
                )}
              >
                <StudioImageFrame
                  image={guide.image}
                  aspectClass="aspect-[16/10]"
                  className="rounded-none border-0 border-b border-border"
                />
                <div className="p-5 flex-1">
                  <h3 className="font-display text-[18px] font-medium text-foreground">
                    {guide.topic}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.55] text-muted">{guide.summary}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 rounded-[var(--radius-md)] bg-surface-elevated border border-border-sage p-7 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5">
            <StudioImageFrame image={activeGuide.image} aspectClass="aspect-[4/3]" />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <p className="text-[13px] font-medium text-accent">Selected Aftercare Guide</p>
            <h3 className="font-display text-[26px] font-medium text-foreground">
              {activeGuide.topic}
            </h3>
            <p className="text-[15.5px] leading-[1.65] text-muted">{activeGuide.summary}</p>
            <ul className="space-y-2.5 pt-1">
              {activeGuide.checklist.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] text-foreground">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-warm shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
