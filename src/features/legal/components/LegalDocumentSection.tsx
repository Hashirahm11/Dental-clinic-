import type { ReactNode } from 'react';
import { Button } from '@/src/shared/ui/Button';

export interface LegalArticleSection {
  heading: string;
  body: ReactNode;
}

export interface LegalDocumentSectionProps {
  kicker: string;
  title: string;
  notice: string;
  sections: LegalArticleSection[];
  backLabel: string;
  backTo: string;
}

export function LegalDocumentSection({
  kicker,
  title,
  notice,
  sections,
  backLabel,
  backTo,
}: LegalDocumentSectionProps) {
  return (
    <section className="py-16 lg:py-24 bg-surface">
      <div className="container-narrow space-y-6">
        <p className="text-[13px] font-medium tracking-[0.04em] text-accent">{kicker}</p>
        <h1 className="font-display text-[clamp(2rem,3.4vw,2.8rem)] font-medium text-foreground">
          {title}
        </h1>
        <div className="rounded-[var(--radius-md)] bg-surface-elevated border border-border p-7 md:p-10 space-y-5 text-[15.5px] leading-[1.75] text-muted">
          <p className="text-foreground font-medium">{notice}</p>
          {sections.map((section) => (
            <div key={section.heading} className="space-y-3 pt-2">
              <h2 className="font-display text-[22px] font-medium text-foreground">
                {section.heading}
              </h2>
              <p>{section.body}</p>
            </div>
          ))}
          <div className="pt-4">
            <Button to={backTo} variant="outline">
              {backLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
