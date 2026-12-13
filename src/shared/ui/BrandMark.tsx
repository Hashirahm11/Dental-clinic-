export interface BrandMarkProps {
  tone?: 'dark' | 'light';
}

export function BrandMark({ tone = 'dark' }: BrandMarkProps) {
  const bg = tone === 'dark' ? 'var(--accent)' : 'var(--surface)';
  const stroke = tone === 'dark' ? 'var(--surface)' : 'var(--accent)';

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="14" fill={bg} />
      <path
        d="M23.5 18C18.8 18 15.5 21.6 15.5 26.5C15.5 32.8 18.6 38.6 20.6 44.8C21.3 47 22.9 48 24.4 48C26.1 48 27.1 46.5 27.9 43.2C28.8 39.4 29.9 37 32 37C34.1 37 35.2 39.4 36.1 43.2C36.9 46.5 37.9 48 39.6 48C41.1 48 42.7 47 43.4 44.8C45.4 38.6 48.5 32.8 48.5 26.5C48.5 21.6 45.2 18 40.5 18C37.4 18 35.2 19.6 32 19.6C28.8 19.6 26.6 18 23.5 18Z"
        stroke={stroke}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="20" r="3.2" fill="var(--accent-warm)" />
    </svg>
  );
}
