import { CLINIC_CONFIG } from '@/src/data/clinic';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function TeamDirectorySection() {
  return (
    <section id="team" className="py-16 lg:py-24 bg-surface-elevated">
      <div className="container-studio">
        <SectionHeading
          kicker="Our Team"
          title="Meet Our Dental Professionals"
          description="Sample team profiles below can be customized directly in src/data/clinic.ts with your practitioners and clinical focus areas."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {CLINIC_CONFIG.team.map((member) => (
            <article
              key={member.id}
              className="rounded-[var(--radius-md)] bg-surface border border-border overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
            >
              <div className="sm:col-span-5 min-w-0">
                <StudioImageFrame
                  image={member.image}
                  aspectClass="aspect-[4/5] sm:aspect-auto sm:h-full"
                  imgClassName="object-top"
                  className="rounded-none border-0 sm:h-full sm:min-h-[240px]"
                />
              </div>
              <div className="sm:col-span-7 p-6 lg:p-7 flex flex-col justify-center">
                <p className="text-[12.5px] font-medium text-accent">{member.specialty}</p>
                <h3 className="font-display text-[22px] font-medium text-foreground mt-1">
                  {member.name}
                </h3>
                <p className="text-[14px] text-muted mt-0.5">{member.role}</p>
                <p className="mt-3.5 text-[14.5px] leading-[1.65] text-muted">{member.bio}</p>
                <p className="mt-4 pt-3 border-t border-border text-[13px] text-accent">
                  {member.focusAreas.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
