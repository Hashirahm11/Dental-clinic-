import { CLINIC_CONFIG } from '@/src/data/clinic';
import { Button } from '@/src/shared/ui/Button';
import { SectionHeading } from '@/src/shared/ui/SectionHeading';
import { StudioImageFrame } from '@/src/shared/ui/StudioImageFrame';

export function DentalTeamSection() {
  return (
    <section className="py-16 lg:py-24 bg-surface-elevated border-y border-border">
      <div className="container-studio">
        <SectionHeading
          kicker="Our Clinicians"
          title="Meet Your Dental Team"
          description="Collaborative care delivered by clinicians focused on gentle communication and transparent guidance."
          action={
            <Button to="/about#team" variant="secondary">
              Meet Our Team
            </Button>
          }
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {CLINIC_CONFIG.team.map((member) => (
            <article key={member.id} className="editorial-card flex flex-col">
              <StudioImageFrame
                image={member.image}
                aspectClass="aspect-[3/4]"
                imgClassName="object-top"
              />
              <div className="pt-4">
                <p className="text-[12.5px] font-medium text-accent">{member.specialty}</p>
                <h3 className="font-display text-[21px] font-medium text-foreground mt-1">
                  {member.name}
                </h3>
                <p className="text-[13.5px] text-muted mt-0.5">{member.role}</p>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-muted">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
