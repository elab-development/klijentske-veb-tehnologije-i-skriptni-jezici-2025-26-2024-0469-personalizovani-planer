import { Link } from 'react-router-dom';
import {
  Briefcase,
  Calendar,
  CalendarDays,
  Clock,
  GraduationCap,
  WandSparkles,
} from 'lucide-react';

import PlannerPreview from '../components/planners/PlannerPreview';
import { colorOptions, plannerTypes } from '../data/plannerCatalog';
import type { PlannerTypeId } from '../types/Planner';

const typeIcons = {
  daily: Clock,
  weekly: Calendar,
  yearly: CalendarDays,
  monthly: Calendar,
  student: GraduationCap,
  business: Briefcase,
};

const previewColorByType: Record<PlannerTypeId, string> = {
  daily: 'blush',
  weekly: 'lavender',
  yearly: 'gold',
  monthly: 'sage',
  student: 'sky',
  business: 'gold',
};

const Planners = () => {
  return (
    <main className='bg-stone-50 text-stone-900'>
      <section className='bg-linear-to-br from-stone-50 via-rose-50 to-violet-50 px-6 py-12 sm:px-10'>
        <div className='mx-auto max-w-6xl'>
          <p className='text-xs font-bold uppercase tracking-[0.2em] text-stone-400'>
            Tipovi planera
          </p>
          <h1 className='mt-3 font-serif text-4xl text-stone-900 sm:text-5xl'>
            Izaberi osnovu za svoj planer
          </h1>
          <p className='mt-4 max-w-2xl text-sm leading-7 text-stone-500 sm:text-base'>
            Koristimo pet osnovnih tipova iz referentnog dizajna. Svaki tip možeš
            dalje da prilagodiš kroz naslovnu stranu, boju korica, format, broj
            stranica, papir i dodatne opcije.
          </p>
        </div>
      </section>

      <section className='px-6 py-10 sm:px-10'>
        <div className='mx-auto grid max-w-6xl gap-5 md:grid-cols-2 xl:grid-cols-3'>
          {plannerTypes.map((plannerType) => {
            const Icon = typeIcons[plannerType.id];
            const color = colorOptions.find(
              (colorOption) => colorOption.id === previewColorByType[plannerType.id],
            )!;

            return (
              <article
                className='flex min-h-[360px] flex-col overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm shadow-stone-900/5'
                key={plannerType.id}
              >
                <div className='flex h-44 items-center justify-center bg-linear-to-br from-stone-100 to-violet-50'>
                  <PlannerPreview
                    colorFrom={color.colorFrom}
                    colorTo={color.colorTo}
                    name={plannerType.name}
                    preview={plannerType.preview}
                    size='sm'
                  />
                </div>

                <div className='flex flex-1 flex-col p-5'>
                  <div className='flex flex-wrap gap-2'>
                    {plannerType.tags.map((tag) => (
                      <span
                        className='inline-flex items-center gap-1 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800'
                        key={tag}
                      >
                        <Icon aria-hidden='true' className='h-3.5 w-3.5' />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className='mt-4 font-serif text-2xl text-stone-900'>
                    {plannerType.name}
                  </h2>
                  <p className='mt-3 flex-1 text-sm leading-6 text-stone-500'>
                    {plannerType.description}
                  </p>

                  <div className='mt-6 flex items-center justify-between gap-4'>
                    <div className='font-serif text-2xl font-bold text-stone-900'>
                      {plannerType.basePrice.toLocaleString('sr-RS')}
                      <span className='ml-1 text-sm font-normal text-stone-400'>
                        din
                      </span>
                    </div>
                    <Link
                      className='flex min-h-11 items-center justify-center gap-2 rounded-lg bg-stone-900 px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-stone-700'
                      to={`/make-planner?type=${plannerType.id}`}
                    >
                      <WandSparkles aria-hidden='true' className='h-4 w-4' />
                      Personalizuj
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default Planners;
