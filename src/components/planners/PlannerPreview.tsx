import type { PlannerType } from '../../types/Planner';

interface PlannerPreviewProps {
  colorFrom: string;
  colorTo: string;
  name: string;
  preview: PlannerType['preview'];
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'h-28 w-22',
  md: 'h-56 w-44',
  lg: 'h-80 w-64',
};

const PlannerPreview = ({
  colorFrom,
  colorTo,
  name,
  preview,
  size = 'md',
}: PlannerPreviewProps) => {
  const isSmall = size === 'sm';

  return (
    <div
      className={`${sizeClasses[size]} overflow-hidden rounded-lg shadow-xl shadow-stone-900/15`}
      style={{
        background: `linear-gradient(150deg, ${colorFrom}, ${colorTo})`,
      }}
    >
      <div className='flex h-full flex-col p-4'>
        <div className='font-serif text-sm font-semibold text-stone-900/80'>
          {name}
        </div>
        <div className='mt-1 text-[10px] font-medium text-stone-700/60'>
          2026 · Personalizovano
        </div>

        {preview === 'year' ? (
          <div className='mt-4 grid grid-cols-3 gap-2'>
            {Array.from({ length: 12 }).map((_, index) => (
              <div
                className={`rounded bg-stone-900/10 ${
                  isSmall ? 'h-3' : 'h-6'
                } ${index === 0 || index === 4 || index === 10 ? 'bg-stone-900/25' : ''}`}
                key={index}
              />
            ))}
          </div>
        ) : preview === 'month' || preview === 'week' ? (
          <div
            className={`mt-4 grid grid-cols-7 gap-1 ${isSmall ? 'gap-0.5' : ''}`}
          >
            {Array.from({ length: preview === 'month' ? 21 : 14 }).map(
              (_, index) => (
                <div
                  className={`aspect-square rounded bg-stone-900/10 ${
                    index === 9 || index === 12 ? 'bg-stone-900/25' : ''
                  }`}
                  key={index}
                />
              ),
            )}
          </div>
        ) : (
          <div className='mt-5 flex flex-1 flex-col gap-2'>
            {Array.from({ length: preview === 'student' ? 5 : 7 }).map(
              (_, index) => (
                <div className='flex items-center gap-2' key={index}>
                  {preview === 'student' && (
                    <div className='size-1.5 rounded-full bg-stone-900/25' />
                  )}
                  <div
                    className={`h-1 rounded-full bg-stone-900/12 ${
                      index % 3 === 1
                        ? 'w-4/5'
                        : index % 3 === 2
                          ? 'w-3/5'
                          : 'w-full'
                    }`}
                  />
                </div>
              ),
            )}
          </div>
        )}

        <div
          className={`mt-auto rounded-full bg-amber-300/45 ${
            isSmall ? 'size-5' : 'size-9'
          }`}
        />
      </div>
    </div>
  );
};

export default PlannerPreview;
