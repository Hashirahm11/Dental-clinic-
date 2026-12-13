import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CLINIC_CONFIG } from '@/src/data/clinic';
import { HEADER_NAV_ITEMS, SERVICES_DROPDOWN_ITEMS } from '@/src/data/navigation';
import { cn } from '@/src/shared/lib/cn';
import { BrandMark } from '@/src/shared/ui/BrandMark';
import { Button } from '@/src/shared/ui/Button';

export function Header() {
  const [hoverOpen, setHoverOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const dropdownOpen = hoverOpen || pinnedOpen;
  const isServicesActive = location.pathname.startsWith('/services');

  useEffect(() => {
    setHoverOpen(false);
    setPinnedOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setHoverOpen(false);
        setPinnedOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setHoverOpen(false);
        setPinnedOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] bg-surface/95 backdrop-blur-sm border-b border-border">
      <div className="container-studio h-[var(--header-height)] flex items-center justify-between gap-3 md:gap-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 min-[375px]:gap-3 text-foreground whitespace-nowrap shrink-0"
        >
          <BrandMark tone="dark" />
          <span className="font-display text-[17px] min-[375px]:text-[19px] md:text-[21px] font-medium tracking-[-0.02em]">
            {CLINIC_CONFIG.brandName}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {HEADER_NAV_ITEMS.map((item) => {
            if (item.hasDropdown) {
              return (
                <div
                  key={item.to}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setHoverOpen(true)}
                  onMouseLeave={() => setHoverOpen(false)}
                >
                  <div className="inline-flex items-center gap-1">
                    <Link
                      to={item.to}
                      className={cn(
                        'text-[15px] font-medium py-1 whitespace-nowrap shrink-0 transition-colors duration-[var(--duration-fast)] border-b-2',
                        isServicesActive
                          ? 'text-accent border-accent'
                          : 'text-foreground border-transparent hover:text-accent'
                      )}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label="Toggle dental services menu"
                      aria-expanded={dropdownOpen}
                      onClick={(event) => {
                        if (event.detail === 0) {
                          setPinnedOpen((prev) => !prev);
                        } else if (!pinnedOpen) {
                          setPinnedOpen(true);
                        } else {
                          setPinnedOpen(false);
                          setHoverOpen(false);
                        }
                      }}
                      className="p-1 text-muted hover:text-accent rounded cursor-pointer"
                    >
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 transition-transform duration-[var(--duration-base)]',
                          dropdownOpen && 'rotate-180'
                        )}
                      />
                    </button>
                  </div>

                  {dropdownOpen && (
                    <div
                      role="menu"
                      aria-label="Dental treatments"
                      className="absolute left-0 top-full pt-2 w-[340px] z-[var(--z-dropdown)]"
                    >
                      <div className="rounded-[var(--radius-md)] bg-surface-elevated border border-border shadow-[var(--shadow-dropdown)] p-2">
                        {SERVICES_DROPDOWN_ITEMS.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            role="menuitem"
                            className={cn(
                              'block px-3.5 py-2.5 rounded-[var(--radius-sm)] transition-colors duration-[var(--duration-fast)]',
                              location.pathname === sub.to
                                ? 'bg-surface-sage text-accent'
                                : 'hover:bg-surface text-foreground'
                            )}
                          >
                            <div className="text-[14px] font-medium text-accent">{sub.label}</div>
                            <div className="text-[12.5px] leading-snug text-muted mt-0.5">
                              {sub.description}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'text-[15px] font-medium py-1 whitespace-nowrap shrink-0 transition-colors duration-[var(--duration-fast)] border-b-2',
                    isActive
                      ? 'text-accent border-accent'
                      : 'text-foreground border-transparent hover:text-accent'
                  )
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <Button to="/contact" variant="primary" size="md">
              Book Appointment
            </Button>
          </div>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[var(--radius-sm)] border border-border bg-surface-elevated text-foreground hover:border-accent transition-colors duration-[var(--duration-fast)] active:scale-[0.97] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-surface border-t border-border px-5 py-5 max-h-[calc(100dvh-var(--header-height))] overflow-y-auto"
        >
          <div className="flex flex-col gap-1">
            {HEADER_NAV_ITEMS.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div key={item.to} className="border-b border-border pb-2 mb-1">
                    <div className="flex items-center justify-between">
                      <Link
                        to={item.to}
                        className={cn(
                          'py-2.5 text-[16px] font-medium',
                          isServicesActive ? 'text-accent' : 'text-foreground'
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label="Toggle services submenu"
                        aria-expanded={mobileServicesOpen}
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="w-11 h-11 inline-flex items-center justify-center text-accent cursor-pointer"
                      >
                        <ChevronDown
                          className={cn(
                            'w-5 h-5 transition-transform duration-[var(--duration-fast)]',
                            mobileServicesOpen && 'rotate-180'
                          )}
                        />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <div className="pl-3 flex flex-col gap-1 pb-2">
                        {SERVICES_DROPDOWN_ITEMS.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className={cn(
                              'py-2 px-3 rounded-[var(--radius-sm)] text-[14.5px]',
                              location.pathname === sub.to
                                ? 'bg-surface-sage-tint text-accent font-medium'
                                : 'text-muted'
                            )}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'py-2.5 text-[16px] font-medium border-b border-border',
                      isActive ? 'text-accent' : 'text-foreground'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
            <div className="pt-4">
              <Button to="/contact" variant="primary" size="lg" className="w-full">
                Book Appointment
              </Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
