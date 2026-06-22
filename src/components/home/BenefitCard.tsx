import type { LucideIcon } from 'lucide-react';

interface BenefitCardProps {
  description: string;
  icon: LucideIcon;
  title: string;
}

const BenefitCard = ({ description, icon: Icon, title }: BenefitCardProps) => (
  <article className='rounded-lg border border-stone-200 bg-white p-6 shadow-sm shadow-stone-900/5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-stone-900/10'>
    <div className='mb-5 flex size-12 items-center justify-center rounded-lg bg-violet-100 text-violet-800'>
      <Icon aria-hidden='true' className='h-6 w-6' />
    </div>
    <h3 className='font-serif text-2xl text-stone-900'>{title}</h3>
    <p className='mt-3 text-sm leading-7 text-stone-500'>{description}</p>
  </article>
);

export default BenefitCard;
