import type { KeyboardEvent } from 'react';

export function getNextTabIndex(key: string, currentIndex: number, count: number): number | null {
  if (count <= 0) return null;

  switch (key) {
    case 'ArrowRight':
    case 'ArrowDown':
      return (currentIndex + 1) % count;
    case 'ArrowLeft':
    case 'ArrowUp':
      return (currentIndex - 1 + count) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return null;
  }
}

export function handleTabListKeyDown(
  event: KeyboardEvent<HTMLElement>,
  currentIndex: number,
  count: number,
  onSelect: (nextIndex: number) => void,
  focusElement?: (nextIndex: number) => void
) {
  const nextIndex = getNextTabIndex(event.key, currentIndex, count);
  if (nextIndex === null) return;

  event.preventDefault();
  onSelect(nextIndex);
  focusElement?.(nextIndex);
}
