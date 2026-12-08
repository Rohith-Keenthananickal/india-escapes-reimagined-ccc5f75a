import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CATEGORY_MENU_TREE, type CategoryMenuNode } from '../data/experienceContent';

interface CategoryMegaMenuProps {
  onSelect: (node: CategoryMenuNode) => void;
  className?: string;
}

/**
 * Three-level cascading Category dropdown (Category -> Subcategory -> Activity)
 * rendered in a native `popover="auto"` top-layer overlay so it is never clipped
 * by the hero's `overflow-hidden`.
 */
export const CategoryMegaMenu = ({ onSelect, className }: CategoryMegaMenuProps) => {
  const popoverId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const col1Ref = useRef<HTMLDivElement>(null);
  const col2Ref = useRef<HTMLDivElement>(null);
  const col3Ref = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [activeL1, setActiveL1] = useState<CategoryMenuNode>(CATEGORY_MENU_TREE[0]);
  const [activeL2, setActiveL2] = useState<CategoryMenuNode | null>(
    CATEGORY_MENU_TREE[0]?.children?.find((c) => c.children?.length) ??
      CATEGORY_MENU_TREE[0]?.children?.[0] ??
      null
  );

  // Sync React state with native popover toggle events and position fallback
  // for browsers without CSS Anchor Positioning (`position-area`).
  useEffect(() => {
    const pop = popoverRef.current;
    if (!pop) return;

    const positionFallback = () => {
      if (typeof CSS !== 'undefined' && CSS.supports?.('position-area: block-end')) return;
      const trigger = triggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const top = Math.min(rect.bottom + 10, window.innerHeight - 40);
      const maxLeft = Math.max(12, window.innerWidth - pop.offsetWidth - 12);
      const left = Math.min(Math.max(12, rect.left), maxLeft);
      pop.style.position = 'fixed';
      pop.style.inset = 'auto';
      pop.style.margin = '0';
      pop.style.top = `${top}px`;
      pop.style.left = `${left}px`;
    };

    const onToggle = (e: Event) => {
      const nextOpen = (e as ToggleEvent).newState === 'open';
      setIsOpen(nextOpen);
      if (nextOpen) {
        requestAnimationFrame(positionFallback);
      }
    };

    pop.addEventListener('toggle', onToggle);
    return () => pop.removeEventListener('toggle', onToggle);
  }, []);

  const closeMenu = useCallback(() => {
    const pop = popoverRef.current;
    if (pop && pop.matches(':popover-open')) {
      pop.hidePopover();
    }
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  const handleSelectL1 = (node: CategoryMenuNode) => {
    setActiveL1(node);
    const defaultChild = node.children?.find((c) => c.children?.length) ?? node.children?.[0] ?? null;
    setActiveL2(defaultChild);
  };

  const handleChoose = (node: CategoryMenuNode) => {
    onSelect(node);
    const pop = popoverRef.current;
    if (pop && pop.matches(':popover-open')) {
      pop.hidePopover();
    }
  };

  const focusColumnItem = (col: HTMLDivElement | null, index: number) => {
    if (!col) return;
    const items = Array.from(col.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]'));
    if (!items.length) return;
    const clamped = ((index % items.length) + items.length) % items.length;
    items[clamped]?.focus();
  };

  const handleColumnKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    colIndex: 1 | 2 | 3
  ) => {
    const cols = [col1Ref.current, col2Ref.current, col3Ref.current];
    const currentCol = cols[colIndex - 1];
    if (!currentCol) return;
    const items = Array.from(currentCol.querySelectorAll<HTMLButtonElement>('button[role="menuitem"]'));
    const currentIdx = items.indexOf(document.activeElement as HTMLButtonElement);

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      focusColumnItem(currentCol, currentIdx + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      focusColumnItem(currentCol, currentIdx - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      focusColumnItem(currentCol, 0);
    } else if (e.key === 'End') {
      e.preventDefault();
      focusColumnItem(currentCol, items.length - 1);
    } else if (e.key === 'ArrowRight') {
      if (colIndex === 1 && activeL1.children?.length) {
        e.preventDefault();
        focusColumnItem(col2Ref.current, 0);
      } else if (colIndex === 2 && activeL2?.children?.length) {
        e.preventDefault();
        focusColumnItem(col3Ref.current, 0);
      }
    } else if (e.key === 'ArrowLeft') {
      if (colIndex === 3) {
        e.preventDefault();
        focusColumnItem(col2Ref.current, 0);
      } else if (colIndex === 2) {
        e.preventDefault();
        focusColumnItem(col1Ref.current, 0);
      } else {
        e.preventDefault();
        closeMenu();
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeMenu();
    }
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const pop = popoverRef.current;
      if (pop && !pop.matches(':popover-open')) {
        pop.showPopover();
      }
      requestAnimationFrame(() => focusColumnItem(col1Ref.current, 0));
    }
  };

  const l2Items = activeL1?.children ?? [];
  const l3Items = activeL2?.children ?? [];

  return (
    <div className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        {...({ popovertarget: popoverId, popovertargetaction: 'toggle' } as Record<string, string>)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={popoverId}
        onKeyDown={handleTriggerKeyDown}
        data-testid="category-menu-trigger"
        className={cn(
          'hero-explore-item group w-full rounded-xl px-4 py-2 text-left transition-colors hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-none',
          isOpen && 'bg-white/15'
        )}
      >
        <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">
          Experiences
        </span>
        <span className="mt-0.5 flex items-center gap-1 font-heading text-base font-semibold text-white">
          <span className={cn(isOpen && 'text-exp-sun')}>Category</span>
          <ChevronDown
            className={cn(
              'h-4 w-4 text-exp-sun transition-transform duration-200',
              isOpen ? 'rotate-180' : 'group-hover:translate-y-0.5'
            )}
          />
        </span>
      </button>

      <div
        ref={popoverRef}
        id={popoverId}
        popover="auto"
        data-testid="category-mega-menu"
        style={
          {
            positionArea: 'block-end span-inline-end',
            positionTryFallbacks: 'flip-inline, flip-block',
          } as React.CSSProperties
        }
        className="mt-2.5 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-xl border border-black/10 bg-white text-exp-ink shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] backdrop-blur-md"
      >
        <div className="flex max-h-[min(72vh,460px)] flex-col divide-y divide-black/10 overflow-y-auto md:h-[440px] md:flex-row md:divide-x md:divide-y-0 md:overflow-hidden">
          {/* Column 1: Primary Categories */}
          <div
            ref={col1Ref}
            role="menu"
            aria-label="Experience categories"
            onKeyDown={(e) => handleColumnKeyDown(e, 1)}
            style={{ scrollbarGutter: 'stable' }}
            className="shrink-0 overflow-y-auto bg-white p-2 md:h-full md:w-[260px]"
          >
            {CATEGORY_MENU_TREE.map((cat) => {
              const isSelected = activeL1?.id === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="menuitem"
                  aria-haspopup={cat.children?.length ? 'menu' : undefined}
                  aria-expanded={cat.children?.length ? isSelected : undefined}
                  onMouseEnter={() => handleSelectL1(cat)}
                  onFocus={() => handleSelectL1(cat)}
                  onClick={() => handleChoose(cat)}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-left text-[13px] font-medium transition-colors',
                    isSelected
                      ? 'bg-exp-teal/15 text-exp-deep'
                      : 'text-exp-ink/85 hover:bg-black/5'
                  )}
                >
                  <span className="truncate">{cat.label}</span>
                  {cat.children && cat.children.length > 0 && (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-exp-ink/45" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Column 2: Subcategories */}
          <div
            ref={col2Ref}
            role="menu"
            aria-label={`${activeL1.label} subcategories`}
            onKeyDown={(e) => handleColumnKeyDown(e, 2)}
            style={{ scrollbarGutter: 'stable' }}
            className="shrink-0 overflow-y-auto bg-neutral-50/70 p-2 md:h-full md:w-[245px]"
          >
            {l2Items.map((sub) => {
              const isSelected = activeL2?.id === sub.id;
              const hasChildren = Boolean(sub.children?.length);
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="menuitem"
                  aria-haspopup={hasChildren ? 'menu' : undefined}
                  aria-expanded={hasChildren ? isSelected : undefined}
                  onMouseEnter={() => setActiveL2(sub)}
                  onFocus={() => setActiveL2(sub)}
                  onClick={() => handleChoose(sub)}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-1.5 text-left text-[13px] font-medium transition-colors',
                    isSelected && hasChildren
                      ? 'bg-exp-teal/15 text-exp-deep'
                      : isSelected
                        ? 'bg-black/5 text-exp-ink'
                        : 'text-exp-ink/80 hover:bg-black/5'
                  )}
                >
                  <span className="truncate">{sub.label}</span>
                  {hasChildren && (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-exp-ink/45" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Column 3: Specific Activities (kept mounted on desktop to prevent width jumping) */}
          <div
            ref={col3Ref}
            role="menu"
            aria-label={`${activeL2?.label ?? 'Activity'} options`}
            onKeyDown={(e) => handleColumnKeyDown(e, 3)}
            style={{ scrollbarGutter: 'stable' }}
            className={cn(
              'shrink-0 overflow-y-auto bg-white p-2 md:h-full md:w-[235px]',
              l3Items.length === 0 && 'hidden md:block'
            )}
          >
            {l3Items.length > 0 ? (
              l3Items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  onClick={() => handleChoose(item)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-1.5 text-left text-[13px] font-medium text-exp-ink/80 transition-colors hover:bg-exp-teal/15 hover:text-exp-deep"
                >
                  <span className="truncate">{item.label}</span>
                </button>
              ))
            ) : (
              <div className="flex h-full items-center justify-center px-4 text-center text-xs text-exp-ink/45">
                Click {activeL2?.label ?? activeL1.label} to browse experiences
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryMegaMenu;
