import type { ReactNode } from 'react';
import { Check } from 'lucide-react';

interface SelectionButtonProps {
  children?: ReactNode;
  description?: string;
  label: string;
  onClick: () => void;
  price?: number;
  selected: boolean;
}

const SelectionButton = ({
  children,
  description,
  label,
  onClick,
  price = 0,
  selected,
}: SelectionButtonProps) => (
  <button
    className={`min-h-20 rounded-lg border p-4 text-left transition hover:-translate-y-0.5 ${
      selected
        ? 'border-violet-300 bg-violet-50 shadow-sm shadow-violet-100'
        : 'border-stone-200 bg-white hover:border-stone-300'
    }`}
    onClick={onClick}
    type='button'
  >
    <span className='flex items-start justify-between gap-3'>
      <span>
        <span className='block text-sm font-bold text-stone-900'>{label}</span>
        {description && (
          <span className='mt-1 block text-xs leading-5 text-stone-500'>
            {description}
          </span>
        )}
      </span>
      {selected && <Check aria-hidden='true' className='h-4 w-4 text-violet-700' />}
    </span>
    {children}
    <span className='mt-3 block text-xs font-semibold text-amber-700'>
      {price > 0 ? `+${price.toLocaleString('sr-RS')} din` : 'Uključeno'}
    </span>
  </button>
);

export default SelectionButton;
