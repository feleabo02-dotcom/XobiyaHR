import { Children, createContext, isValidElement, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SelectContextValue {
  value: string;
  setValue: (value: string) => void;
  placeholder?: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  labels: Record<string, string>;
  registerLabel: (value: string, label?: string) => void;
}

const SelectContext = createContext<SelectContextValue | null>(null);

function useSelect() {
  const ctx = useContext(SelectContext);
  if (!ctx) throw new Error('Select components must be used inside <Select>');
  return ctx;
}

export interface SelectProps {
  value?: string | number;
  defaultValue?: string | number;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  className?: string;
  children: ReactNode;
}

export function Select({ value, defaultValue = '', onValueChange, placeholder, className, children }: SelectProps) {
  const [internal, setInternal] = useState(String(defaultValue));
  const [open, setOpen] = useState(false);
  const [labels, setLabels] = useState<Record<string, string>>({});
  const current = value !== undefined ? String(value) : internal;

  const setValue = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const registerLabel = useCallback((next: string, label?: string) => {
    if (!label) return;
    setLabels((prev) => (prev[next] === label ? prev : { ...prev, [next]: label }));
  }, []);

  return (
    <SelectContext.Provider value={{ value: current, setValue, placeholder, open, setOpen, labels, registerLabel }}>
      <div className={cn('relative', className)}>{children}</div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ children, className, 'aria-label': ariaLabel }: { children?: ReactNode; className?: string; 'aria-label'?: string }) {
  const { value, placeholder, open, setOpen } = useSelect();
  const items = Children.toArray(children);
  const valueNode = items.find((child) => isValidElement(child) && (child.type as { displayName?: string }).displayName === 'SelectValue');
  const contentNode = items.find((child) => isValidElement(child) && (child.type as { displayName?: string }).displayName === 'SelectContent');

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={cn(
          'flex h-9 w-full items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FE4E00]/40 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
          className,
        )}
      >
        {valueNode ?? <span className={value ? '' : 'text-slate-400'}>{value || placeholder || 'Select...'}</span>}
        <ChevronDown className="h-4 w-4 shrink-0 opacity-60" />
      </button>
      {open && contentNode}
    </div>
  );
}

export function SelectValue({ children, placeholder }: { children?: ReactNode; placeholder?: string }) {
  const ctx = useSelect();
  return (
    <span className={ctx.value ? '' : 'text-slate-400'}>
      {children ?? (ctx.value ? (ctx.labels[ctx.value] ?? ctx.value) : (ctx.placeholder || placeholder || 'Select...'))}
    </span>
  );
}
SelectValue.displayName = 'SelectValue';

export function SelectContent({ children, className }: { children?: ReactNode; className?: string }) {
  const { setOpen } = useSelect();
  return (
    <div
      role="listbox"
      onClick={() => setOpen(false)}
      className={cn(
        'absolute left-0 top-full z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-slate-200 bg-white p-1 shadow-lg dark:border-slate-700 dark:bg-slate-800',
        className,
      )}
    >
      {children}
    </div>
  );
}
SelectContent.displayName = 'SelectContent';

export function SelectItem({ value, children, className }: { value: string | number; children?: ReactNode; className?: string }) {
  const { setValue, registerLabel } = useSelect();
  useEffect(() => {
    registerLabel(String(value), typeof children === 'string' ? children : undefined);
  }, [value, children, registerLabel]);
  return (
    <button
      type="button"
      role="option"
      onClick={() => setValue(String(value))}
      className={cn(
        'flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700',
        className,
      )}
    >
      {children ?? String(value)}
    </button>
  );
}
