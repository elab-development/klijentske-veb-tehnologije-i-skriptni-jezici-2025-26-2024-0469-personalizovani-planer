import type { PriceBreakdown } from '../../types/Planner';

interface PriceSummaryProps {
  priceBreakdown: PriceBreakdown;
}

const formatPrice = (price: number) => `${price.toLocaleString('sr-RS')} din`;

const PriceSummary = ({ priceBreakdown }: PriceSummaryProps) => {
  const rows = [
    ['Osnovna cena', priceBreakdown.base],
    ['Naslovna strana', priceBreakdown.cover],
    ['Boja korica', priceBreakdown.color],
    ['Format papira', priceBreakdown.format],
    ['Broj stranica', priceBreakdown.pages],
    ['Tip papira', priceBreakdown.paper],
    ['Dodatne opcije', priceBreakdown.extras],
  ] as const;

  return (
    <div className='rounded-lg bg-stone-50 p-5'>
      <div className='space-y-2'>
        {rows.map(([label, price]) => (
          <div
            className='flex items-center justify-between gap-4 text-sm text-stone-600'
            key={label}
          >
            <span>{label}</span>
            <span className='font-semibold text-stone-800'>
              {price > 0 ? `+${formatPrice(price)}` : formatPrice(price)}
            </span>
          </div>
        ))}
      </div>
      <div className='mt-4 flex items-center justify-between gap-4 border-t border-stone-200 pt-4 text-lg font-bold text-stone-900'>
        <span>Ukupno</span>
        <span>{formatPrice(priceBreakdown.total)}</span>
      </div>
    </div>
  );
};

export default PriceSummary;
