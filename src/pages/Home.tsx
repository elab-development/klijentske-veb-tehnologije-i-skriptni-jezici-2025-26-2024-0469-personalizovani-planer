import { Link } from 'react-router-dom';
import {
  BookOpen,
  Palette,
  Save,
  SwatchBook,
  UserRound,
  WandSparkles,
  Zap,
} from 'lucide-react';

import BenefitCard from '../components/home/BenefitCard';
import PlannerPreview from '../components/planners/PlannerPreview';

const benefits = [
  {
    icon: Palette,
    title: 'Potpuna personalizacija',
    description:
      'Biraš svaki detalj: naslovnu stranu, boju korica, format papira, broj stranica, tip papira i dodatke. Tvoj planer, tvoja pravila.',
  },
  {
    icon: SwatchBook,
    title: 'Bogati izbor dizajna',
    description:
      'Više naslovnih strana, pažljivo odabrane palete boja i tri formata papira pomažu ti da brzo pronađeš kombinaciju koja odgovara tvom stilu.',
  },
  {
    icon: Zap,
    title: 'Obračun cene odmah',
    description:
      'Dok menjaš opcije, cena se ažurira odmah. Uvek vidiš osnovnu cenu, dodatke i konačan iznos pre čuvanja planera.',
  },
  {
    icon: Save,
    title: 'Čuvanje u profilu',
    description:
      'Kada si zadovoljan dizajnom, sačuvaj ga u profilu sa svim odabranim atributima i vrati mu se kad god želiš.',
  },
];

const Home = () => {
  return (
    <main className='min-h-screen bg-stone-50 text-stone-900'>
      <section className='px-6 py-12 sm:px-10'>
        <div className='mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_420px]'>
          <div>
            <p className='text-xs font-bold uppercase tracking-[0.2em] text-stone-400'>
              PlanerCraft
            </p>
            <h1 className='mt-4 max-w-3xl font-serif text-5xl leading-tight text-stone-900 sm:text-6xl'>
              Kreiraj planer koji prati tvoj ritam
            </h1>
            <p className='mt-5 max-w-2xl text-base leading-8 text-stone-500'>
              Izaberi jedan od šest tipova planera, prilagodi korice, papir,
              broj stranica i dodatke, pa sačuvaj dizajn u svom profilu.
            </p>

            <div className='mt-8 flex flex-col gap-3 sm:flex-row'>
              <Link
                className='flex min-h-12 items-center justify-center gap-2 rounded-lg bg-stone-900 px-6 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-stone-700'
                to='/planners'
              >
                <BookOpen aria-hidden='true' className='h-4 w-4' />
                Pogledaj planere
              </Link>
              <Link
                className='flex min-h-12 items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-6 text-sm font-bold text-stone-900 transition hover:-translate-y-0.5 hover:border-stone-900'
                to='/profile'
              >
                <UserRound aria-hidden='true' className='h-4 w-4' />
                Moj profil
              </Link>
            </div>
          </div>

          <div className='flex justify-center rounded-lg bg-linear-to-br from-rose-100 via-violet-100 to-amber-100 p-10 shadow-sm shadow-stone-900/5'>
            <div className='relative'>
              <PlannerPreview
                colorFrom='#F2D7D0'
                colorTo='#C4B5E8'
                name='Moj planer'
                preview='week'
                size='lg'
              />
              <div className='absolute -bottom-5 -right-5 flex min-h-14 items-center gap-2 rounded-lg bg-white px-4 text-sm font-bold text-stone-900 shadow-lg shadow-stone-900/10'>
                <WandSparkles
                  aria-hidden='true'
                  className='h-4 w-4 text-amber-600'
                />
                Personalizovano
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className='border-t border-stone-200 bg-white px-6 py-14 sm:px-10'>
        <div className='mx-auto max-w-6xl'>
          <div className='mx-auto max-w-2xl text-center'>
            <p className='text-xs font-bold uppercase tracking-[0.2em] text-stone-400'>
              Zašto PlanerCraft
            </p>
            <h2 className='mt-3 font-serif text-4xl text-stone-900 sm:text-5xl'>
              Sve što trebaš za savršen planer
            </h2>
            <p className='mt-4 text-sm leading-7 text-stone-500 sm:text-base'>
              Platforma te vodi kroz svaki korak personalizacije, od izbora
              osnovnog tipa do čuvanja gotovog dizajna.
            </p>
          </div>

          <div className='mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
            {benefits.map((benefit) => (
              <BenefitCard
                description={benefit.description}
                icon={benefit.icon}
                key={benefit.title}
                title={benefit.title}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
