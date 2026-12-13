import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/data/clinic';
import { cn } from '@/src/shared/lib/cn';
import { handleTabListKeyDown } from '@/src/shared/lib/tabNavigation';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function ClinicalTechnologySection() {
  const technologies = CLINIC_CONFIG.technologies;
  const [activeTechId, setActiveTechId] = useState(technologies[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeTechIndex = Math.max(
    0,
    technologies.findIndex((tech) => tech.id === activeTechId)
  );
  const activeTech = technologies[activeTechIndex] ?? technologies[0];

  return (
    <section className="py-16 lg:py-24 bg-surface-elevated border-y border-border">
      <div className="container-studio">
        <SectionHeading
          kicker="Clinical Technology"
          title="Diagnostic Precision You Can See"
          description="Digital imaging and high-magnification optics let us explain findings clearly on screen before recommending care."
        />

        <div
          role="tablist"
          aria-label="Clinical technologies"
          className="mt-8 flex flex-wrap gap-2 border-b border-border pb-4"
        >
          {technologies.map((tech, index) => {
            const selected = tech.id === activeTech.id;
            return (
              <button
                key={tech.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`tech-tab-${tech.id}`}
                aria-selected={selected}
                aria-controls={`tech-panel-${tech.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTechId(tech.id)}
                onKeyDown={(event) =>
                  handleTabListKeyDown(
                    event,
                    index,
                    technologies.length,
                    (nextIdx) => setActiveTechId(technologies[nextIdx].id),
                    (nextIdx) => tabRefs.current[nextIdx]?.focus()
                  )
                }
                className={cn(
                  'px-4 py-2.5 rounded-[var(--radius-sm)] text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-[var(--duration-fast)] cursor-pointer',
                  selected
                    ? 'bg-accent text-white'
                    : 'bg-surface text-foreground border border-border hover:border-accent'
                )}
              >
                {tech.category}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`tech-panel-${activeTech.id}`}
          aria-labelledby={`tech-tab-${activeTech.id}`}
          className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-7">
            <StudioImageFrame image={activeTech.image} aspectClass="aspect-[16/10]" />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[13px] font-medium text-accent tracking-[0.03em]">
              {activeTech.category}
            </p>
            <h3 className="font-display text-[26px] md:text-[30px] leading-[1.2] font-medium text-foreground">
              {activeTech.title}
            </h3>
            <p className="text-[16px] leading-[1.7] text-muted">{activeTech.summary}</p>
            <div className="rounded-[var(--radius-md)] bg-surface border border-border p-5">
              <p className="text-[13px] font-medium text-accent">How this supports your visit</p>
              <p className="mt-1.5 text-[15px] leading-[1.6] text-foreground">
                {activeTech.patientBenefit}
              </p>
            </div>
            <Link
              to="/services/dental-implants"
              className="inline-flex items-center gap-2 text-[14.5px] font-medium text-accent hover:underline"
            >
              <span>See how 3D imaging supports implant planning</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
