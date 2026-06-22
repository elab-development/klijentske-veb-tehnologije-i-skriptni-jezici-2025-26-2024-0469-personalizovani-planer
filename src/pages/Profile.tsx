import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CirclePlus,
  Globe2,
  LogOut,
  Mail,
  Trash2,
  UserRound,
} from 'lucide-react';
import { toast } from 'react-toastify';

import PlannerPreview from '../components/planners/PlannerPreview';
import { useAuth } from '../contexts/useAuth';
import {
  businessTimezoneOptions,
  findPlannerType,
  plannerTypes,
} from '../data/plannerCatalog';
import { plannerStorage } from '../services/PlannerStorage';
import type { PlannerTypeId, StoredPlanner } from '../types/Planner';

const plannersPerPage = 3;
const allTypesFilter = 'all';

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('sr-RS', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));

const formatBusinessTime = (date: string, timezone: string) =>
  new Intl.DateTimeFormat('sr-RS', {
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    month: 'long',
    timeZone: timezone,
  }).format(new Date(date));

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTypeFilter, setActiveTypeFilter] = useState<
    PlannerTypeId | typeof allTypesFilter
  >(allTypesFilter);
  const [currentPage, setCurrentPage] = useState(1);
  const [savedPlanners, setSavedPlanners] = useState<StoredPlanner[]>(() =>
    currentUser ? plannerStorage.getForUser(currentUser.id) : [],
  );

  if (!currentUser) {
    return <Navigate replace to='/login' />;
  }

  const filteredPlanners =
    activeTypeFilter === allTypesFilter
      ? savedPlanners
      : savedPlanners.filter((planner) => planner.typeId === activeTypeFilter);
  const totalPages = Math.max(1, Math.ceil(filteredPlanners.length / plannersPerPage));
  const visiblePage = Math.min(currentPage, totalPages);
  const paginatedPlanners = filteredPlanners.slice(
    (visiblePage - 1) * plannersPerPage,
    visiblePage * plannersPerPage,
  );

  const handleLogout = () => {
    logout();
    toast.success('Uspešno ste se odjavili.');
    navigate('/login');
  };

  const handleTypeFilterChange = (typeId: PlannerTypeId | typeof allTypesFilter) => {
    setActiveTypeFilter(typeId);
    setCurrentPage(1);
  };

  const handleRemovePlanner = (plannerId: string) => {
    setSavedPlanners(plannerStorage.removeForUser(currentUser.id, plannerId));
    toast.success('Planer je uklonjen iz profila.');
  };

  return (
    <main className='min-h-screen bg-stone-50 px-6 py-10 text-stone-900 sm:px-10'>
      <section className='mx-auto max-w-6xl'>
        <div className='flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between'>
          <div>
            <div className='mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-stone-900 text-white'>
              <UserRound aria-hidden='true' className='h-7 w-7' />
            </div>
            <h1 className='font-serif text-3xl text-stone-900'>
              {currentUser.name}
            </h1>
            <p className='mt-2 text-sm leading-6 text-stone-500'>
              Pregled naloga i sačuvanih personalizovanih planera.
            </p>
          </div>

          <button
            className='flex h-11 items-center justify-center gap-2 rounded-lg bg-stone-900 px-5 text-sm font-semibold text-white shadow-lg shadow-stone-900/10 transition hover:-translate-y-0.5 hover:bg-stone-700 focus:outline-none focus:ring-4 focus:ring-stone-200'
            onClick={handleLogout}
            type='button'
          >
            <LogOut aria-hidden='true' className='h-4 w-4' />
            Odjavi se
          </button>
        </div>

        <div className='mt-8 grid gap-4 sm:grid-cols-2'>
          <div className='rounded-lg border border-stone-200 bg-white p-4'>
            <Mail aria-hidden='true' className='mb-3 h-5 w-5 text-amber-600' />
            <p className='text-xs font-semibold uppercase text-stone-400'>
              Email
            </p>
            <p className='mt-1 break-words text-sm font-semibold text-stone-900'>
              {currentUser.email}
            </p>
          </div>

          <div className='rounded-lg border border-stone-200 bg-white p-4'>
            <BookOpen
              aria-hidden='true'
              className='mb-3 h-5 w-5 text-stone-700'
            />
            <p className='text-xs font-semibold uppercase text-stone-400'>
              Sačuvani planeri
            </p>
            <p className='mt-1 text-sm font-semibold text-stone-900'>
              {savedPlanners.length}
            </p>
          </div>
        </div>

        <section className='mt-8 rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
          <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <div>
              <h2 className='font-serif text-2xl text-stone-900'>
                Moji kreirani planeri
              </h2>
              <p className='mt-1 text-sm text-stone-500'>
                Ovde se čuva svaki planer koji personalizuješ i sačuvaš.
              </p>
            </div>
            <Link
              className='flex min-h-11 items-center justify-center gap-2 rounded-lg bg-amber-600 px-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-amber-700'
              to='/planners'
            >
              <CirclePlus aria-hidden='true' className='h-4 w-4' />
              Kreiraj novi
            </Link>
          </div>

          {savedPlanners.length > 0 && (
            <div className='mt-6 rounded-lg border border-stone-200 bg-stone-50 p-4'>
              <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
                <div>
                  <p className='text-xs font-bold uppercase tracking-[0.18em] text-stone-400'>
                    Filter po tipu
                  </p>
                  <p className='mt-1 text-sm text-stone-500'>
                    Prikaži samo sačuvane planere iz odabranog tipa.
                  </p>
                </div>

                <div className='flex flex-wrap gap-2'>
                  <button
                    className={`min-h-9 rounded-full px-4 text-sm font-semibold transition ${
                      activeTypeFilter === allTypesFilter
                        ? 'bg-stone-900 text-white'
                        : 'bg-white text-stone-600 hover:bg-violet-100 hover:text-violet-800'
                    }`}
                    onClick={() => handleTypeFilterChange(allTypesFilter)}
                    type='button'
                  >
                    Svi
                  </button>
                  {plannerTypes.map((plannerType) => (
                    <button
                      className={`min-h-9 rounded-full px-4 text-sm font-semibold transition ${
                        activeTypeFilter === plannerType.id
                          ? 'bg-stone-900 text-white'
                          : 'bg-white text-stone-600 hover:bg-violet-100 hover:text-violet-800'
                      }`}
                      key={plannerType.id}
                      onClick={() => handleTypeFilterChange(plannerType.id)}
                      type='button'
                    >
                      {plannerType.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {savedPlanners.length === 0 ? (
            <div className='mt-6 rounded-lg border border-dashed border-stone-300 bg-stone-50 p-8 text-center'>
              <BookOpen
                aria-hidden='true'
                className='mx-auto mb-4 h-9 w-9 text-stone-400'
              />
              <h3 className='font-serif text-2xl text-stone-900'>
                Još nema sačuvanih planera
              </h3>
              <p className='mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500'>
                Izaberi jedan od šest tipova planera i sačuvaj svoj prvi dizajn u
                profilu.
              </p>
            </div>
          ) : filteredPlanners.length === 0 ? (
            <div className='mt-6 rounded-lg border border-dashed border-stone-300 bg-stone-50 p-8 text-center'>
              <BookOpen
                aria-hidden='true'
                className='mx-auto mb-4 h-9 w-9 text-stone-400'
              />
              <h3 className='font-serif text-2xl text-stone-900'>
                Nema planera za ovaj tip
              </h3>
              <p className='mx-auto mt-2 max-w-md text-sm leading-6 text-stone-500'>
                Promeni filter ili kreiraj novi planer tog tipa.
              </p>
            </div>
          ) : (
            <>
              <div className='mt-6 text-sm font-semibold text-stone-500'>
                Prikazano: {filteredPlanners.length} planera · strana{' '}
                {visiblePage} od {totalPages}
              </div>

              <div className='mt-4 space-y-4'>
                {paginatedPlanners.map((planner) => {
                  const plannerType = findPlannerType(planner.typeId);
                  const isYearlyPlanner = planner.typeId === 'yearly';
                  const isBusinessPlanner = planner.typeId === 'business';
                  const plannerYear =
                    planner.year ?? new Date(planner.createdAt).getFullYear();
                  const holidays = planner.holidays ?? [];
                  const businessTime = planner.businessTime ?? null;
                  const businessTimezone =
                    businessTimezoneOptions.find(
                      (timezoneOption) =>
                        timezoneOption.timezone === planner.businessTimezone,
                    ) ?? businessTimezoneOptions[0];

                  return (
                    <article
                      className='grid gap-4 rounded-lg border border-stone-200 bg-stone-50 p-4 md:grid-cols-[96px_minmax(0,1fr)_auto]'
                      key={planner.id}
                    >
                      <PlannerPreview
                        colorFrom={planner.colorFrom}
                        colorTo={planner.colorTo}
                        name={planner.typeName}
                        preview={plannerType.preview}
                        size='sm'
                      />

                      <div>
                        <h3 className='font-serif text-xl text-stone-900'>
                          {planner.typeName} ·{' '}
                          {isYearlyPlanner ? `${plannerYear}. · ` : ''}
                          {planner.formatName.split(' ')[0]} · {planner.colorName}
                        </h3>
                        <p className='mt-1 text-sm text-stone-500'>
                          Sačuvano: {formatDate(planner.createdAt)}
                        </p>
                        <div className='mt-3 flex flex-wrap gap-2'>
                          <span className='rounded-full bg-white px-3 py-1 text-xs font-semibold text-stone-700'>
                            {planner.coverName}
                          </span>
                          <span className='rounded-full bg-white px-3 py-1 text-xs font-semibold text-stone-700'>
                            {planner.pages} str
                          </span>
                          <span className='rounded-full bg-white px-3 py-1 text-xs font-semibold text-stone-700'>
                            {planner.paperName}
                          </span>
                          {isYearlyPlanner && (
                            <span className='flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800'>
                              <CalendarDays
                                aria-hidden='true'
                                className='h-3.5 w-3.5'
                              />
                              {plannerYear}. godina
                            </span>
                          )}
                          {isYearlyPlanner && holidays.length > 0 && (
                            <span className='rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800'>
                              {holidays.length} praznika
                            </span>
                          )}
                          {isBusinessPlanner && (
                            <span className='flex items-center gap-1 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800'>
                              <Globe2
                                aria-hidden='true'
                                className='h-3.5 w-3.5'
                              />
                              {businessTimezone.label}
                            </span>
                          )}
                          {isBusinessPlanner && businessTime && (
                            <span className='flex items-center gap-1 rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800'>
                              <Clock3
                                aria-hidden='true'
                                className='h-3.5 w-3.5'
                              />
                              UTC {businessTime.utcOffset}
                            </span>
                          )}
                          {planner.extras.map((extra) => (
                            <span
                              className='rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-800'
                              key={extra}
                            >
                              {extra}
                            </span>
                          ))}
                        </div>
                        {isYearlyPlanner && holidays.length > 0 && (
                          <p className='mt-3 text-sm leading-6 text-stone-500'>
                            Praznici:{' '}
                            {holidays
                              .slice(0, 3)
                              .map((holiday) => holiday.localName)
                              .join(', ')}
                            {holidays.length > 3 ? '...' : ''}
                          </p>
                        )}
                        {isBusinessPlanner && businessTime && (
                          <p className='mt-3 text-sm leading-6 text-stone-500'>
                            Poslovna zona: lokalno vreme{' '}
                            {formatBusinessTime(
                              businessTime.datetime,
                              businessTime.timezone,
                            )}
                            , {businessTime.weekNumber}. nedelja u godini.
                          </p>
                        )}
                      </div>

                      <div className='flex items-center justify-between gap-4 md:flex-col md:items-end'>
                        <div className='font-serif text-2xl font-bold text-stone-900'>
                          {planner.price.toLocaleString('sr-RS')}
                          <span className='ml-1 text-sm font-normal text-stone-400'>
                            din
                          </span>
                        </div>
                        <button
                          aria-label='Ukloni planer'
                          className='flex size-10 items-center justify-center rounded-lg bg-white text-red-600 transition hover:bg-red-50'
                          onClick={() => handleRemovePlanner(planner.id)}
                          type='button'
                        >
                          <Trash2 aria-hidden='true' className='h-4 w-4' />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <div className='mt-6 flex flex-wrap items-center justify-center gap-2'>
                  <button
                    className='flex min-h-10 items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 text-sm font-semibold text-stone-700 transition hover:border-stone-900 disabled:cursor-not-allowed disabled:opacity-40'
                    disabled={visiblePage === 1}
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    type='button'
                  >
                    <ChevronLeft aria-hidden='true' className='h-4 w-4' />
                    Prethodna
                  </button>

                  {Array.from({ length: totalPages }).map((_, index) => {
                    const page = index + 1;

                    return (
                      <button
                        className={`size-10 rounded-lg text-sm font-bold transition ${
                          visiblePage === page
                            ? 'bg-stone-900 text-white'
                            : 'border border-stone-200 bg-white text-stone-700 hover:border-stone-900'
                        }`}
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        type='button'
                      >
                        {page}
                      </button>
                    );
                  })}

                  <button
                    className='flex min-h-10 items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 text-sm font-semibold text-stone-700 transition hover:border-stone-900 disabled:cursor-not-allowed disabled:opacity-40'
                    disabled={visiblePage === totalPages}
                    onClick={() =>
                      setCurrentPage((page) => Math.min(totalPages, page + 1))
                    }
                    type='button'
                  >
                    Sledeća
                    <ChevronRight aria-hidden='true' className='h-4 w-4' />
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </section>
    </main>
  );
};

export default Profile;
