import { SERVICE_DIRECTORY_CATEGORIES } from '@/src/data/services';

export function ServiceJumpBar() {
  return (
    <div className="bg-surface-elevated border-b border-border">
      <div className="container-studio py-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
        <span className="text-muted font-medium">Jump to category:</span>
        {SERVICE_DIRECTORY_CATEGORIES.map((category) => (
          <a
            key={category.id}
            href={`#${category.id}`}
            className="text-accent hover:underline font-medium whitespace-nowrap"
          >
            {category.number}. {category.title}
          </a>
        ))}
      </div>
    </div>
  );
}
