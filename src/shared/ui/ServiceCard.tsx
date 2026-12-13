import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ServiceHighlight } from '@/src/data/services';
import { StudioImageFrame } from './StudioImageFrame';

export interface ServiceCardProps {
  service: ServiceHighlight;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="editorial-card card-hover-lift group flex flex-col rounded-[var(--radius-md)] bg-surface-elevated border border-border overflow-hidden hover:border-accent/40">
      <Link to={service.to} className="block">
        <StudioImageFrame
          image={service.image}
          aspectClass="aspect-[4/3]"
          className="rounded-none border-0 border-b border-border"
        />
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-[12.5px] font-medium text-muted tracking-[0.02em]">
          {service.category}
        </p>
        <h3 className="font-display text-[21px] leading-snug font-medium text-foreground mt-1.5">
          <Link to={service.to} className="hover:text-accent transition-colors">
            {service.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-[15px] leading-[1.6] text-muted flex-1">
          {service.summary}
        </p>
        <div className="mt-5 pt-4 border-t border-border-subtle">
          <Link
            to={service.to}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-accent hover:text-accent-strong transition-colors"
          >
            <span>Learn More</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out)] group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
