import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  BriefcaseBusiness,
  CalendarDays,
  CirclePlus,
  Clock3,
  FileText,
  Globe2,
  Image,
  LoaderCircle,
  Palette,
  Ruler,
  Save,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import { toast } from 'react-toastify';

import PlannerPreview from '../components/planners/PlannerPreview';
import PriceSummary from '../components/planners/PriceSummary';
import SelectionButton from '../components/planners/SelectionButton';
import { useAuth } from '../contexts/useAuth';
import {
  businessTimezoneOptions,
  colorOptions,
  coverOptions,
  defaultPlannerConfig,
  extraOptions,
  findPlannerType,
  formatOptions,
  getOptionById,
  paperOptions,
  plannerTypes,
} from '../data/plannerCatalog';
import { plannerPriceCalculator } from '../services/PlannerPriceCalculator';
import { plannerStorage } from '../services/PlannerStorage';
import { publicHolidayService } from '../services/PublicHolidayService';
import { worldTimeService } from '../services/WorldTimeService';
import type {
  BusinessTimeInfo,
  PlannerConfig,
  PlannerHoliday,
  PlannerTypeId,
  StoredPlanner,
} from '../types/Planner';

const optionSectionTitleClass =
  'mb-4 flex items-center gap-2 text-sm font-bold text-stone-900';
const currentYear = new Date().getFullYear();
const yearOptions = Array.from({ length: 5 }).map(
  (_, index) => currentYear - 1 + index,
);

const formatHolidayDate = (date: string) =>
  new Intl.DateTimeFormat('sr-RS', {
    day: 'numeric',
    month: 'long',
  }).format(new Date(date));

const formatBusinessTime = (date: string, timezone: string) =>
  new Intl.DateTimeFormat('sr-RS', {
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    month: 'long',
    timeZone: timezone,
  }).format(new Date(date));

const MakePlanner = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const selectedType = findPlannerType(searchParams.get('type'));
  const [config, setConfig] = useState<PlannerConfig>(() =>
    defaultPlannerConfig(selectedType.id),
  );
  const [holidays, setHolidays] = useState<PlannerHoliday[]>([]);
  const [holidayStatus, setHolidayStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [businessTime, setBusinessTime] = useState<BusinessTimeInfo | null>(
    null,
  );
  const [businessTimeStatus, setBusinessTimeStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  const isYearlyPlanner = selectedType.id === 'yearly';
  const isBusinessPlanner = selectedType.id === 'business';
  const selectedBusinessTimezone =
    businessTimezoneOptions.find(
      (timezoneOption) => timezoneOption.timezone === config.businessTimezone,
    ) ?? businessTimezoneOptions[0];
  const selectedCover = getOptionById(coverOptions, config.coverId);
  const selectedColor = getOptionById(colorOptions, config.colorId);
  const selectedFormat = getOptionById(formatOptions, config.formatId);
  const selectedPaper = getOptionById(paperOptions, config.paperId);
  const selectedExtras = extraOptions.filter((extra) =>
    config.extraIds.includes(extra.id),
  );

  useEffect(() => {
    if (!isYearlyPlanner) {
      return;
    }

    let shouldIgnore = false;

    Promise.resolve()
      .then(() => {
        if (!shouldIgnore) {
          setHolidayStatus('loading');
          setHolidays([]);
        }

        return publicHolidayService.getSerbianHolidays(config.year);
      })
      .then((apiHolidays) => {
        if (!shouldIgnore) {
          setHolidays(apiHolidays);
          setHolidayStatus('success');
        }
      })
      .catch(() => {
        if (!shouldIgnore) {
          setHolidays([]);
          setHolidayStatus('error');
        }
      });

    return () => {
      shouldIgnore = true;
    };
  }, [config.year, isYearlyPlanner]);

  useEffect(() => {
    if (!isBusinessPlanner) {
      return;
    }

    let shouldIgnore = false;

    Promise.resolve()
      .then(() => {
        if (!shouldIgnore) {
          setBusinessTimeStatus('loading');
          setBusinessTime(null);
        }

        return worldTimeService.getTimeInfo(config.businessTimezone);
      })
      .then((timeInfo) => {
        if (!shouldIgnore) {
          setBusinessTime(timeInfo);
          setBusinessTimeStatus('success');
        }
      })
      .catch(() => {
        if (!shouldIgnore) {
          setBusinessTime(null);
          setBusinessTimeStatus('error');
        }
      });

    return () => {
      shouldIgnore = true;
    };
  }, [config.businessTimezone, isBusinessPlanner]);

  const priceBreakdown = useMemo(
    () => plannerPriceCalculator.calculate(selectedType, config),
    [config, selectedType],
  );

  const updateConfig = (partialConfig: Partial<PlannerConfig>) => {
    setConfig((currentConfig) => ({ ...currentConfig, ...partialConfig }));
  };

  const handleTypeChange = (typeId: PlannerTypeId) => {
    setSearchParams({ type: typeId });
    setConfig(defaultPlannerConfig(typeId));
  };

  const toggleExtra = (extraId: string) => {
    setConfig((currentConfig) => ({
      ...currentConfig,
      extraIds: currentConfig.extraIds.includes(extraId)
        ? currentConfig.extraIds.filter((id) => id !== extraId)
        : [...currentConfig.extraIds, extraId],
    }));
  };

  const handleSavePlanner = () => {
    if (!currentUser) {
      toast.error('Prijavite se pre čuvanja planera.');
      navigate('/login');
      return;
    }

    const storedPlanner: StoredPlanner = {
      id: `${Date.now()}`,
      userId: currentUser.id,
      createdAt: new Date().toISOString(),
      typeId: selectedType.id,
      typeName: selectedType.name,
      coverName: selectedCover.label,
      colorName: selectedColor.label,
      colorFrom: selectedColor.colorFrom,
      colorTo: selectedColor.colorTo,
      formatName: selectedFormat.label,
      pages: config.pages,
      paperName: selectedPaper.label,
      extras: selectedExtras.map((extra) => extra.shortLabel),
      year: config.year,
      holidays: isYearlyPlanner ? holidays : [],
      businessTimezone: isBusinessPlanner ? config.businessTimezone : undefined,
      businessTime: isBusinessPlanner ? businessTime : null,
      price: priceBreakdown.total,
      priceBreakdown,
    };

    plannerStorage.saveForUser(currentUser.id, storedPlanner);
    toast.success('Planer je sačuvan u profilu.');
    navigate('/profile');
  };

  return (
    <main className='bg-stone-50 text-stone-900'>
      <section className='bg-linear-to-br from-stone-50 via-amber-50 to-violet-50 px-6 py-10 sm:px-10'>
        <div className='mx-auto max-w-6xl'>
          <p className='text-xs font-bold uppercase tracking-[0.2em] text-stone-400'>
            Personalizacija planera
          </p>
          <h1 className='mt-3 font-serif text-4xl text-stone-900 sm:text-5xl'>
            Personalizuj: {selectedType.name}
          </h1>
          <p className='mt-4 max-w-2xl text-sm leading-7 text-stone-500 sm:text-base'>
            Izaberi naslovnu stranu, boju korica, format papira, broj stranica,
            tip papira i dodatne opcije za svoj planer.
          </p>
        </div>
      </section>

      <section className='px-6 py-10 sm:px-10'>
        <div className='mx-auto grid max-w-6xl gap-8 lg:grid-cols-[360px_minmax(0,1fr)]'>
          <aside className='lg:sticky lg:top-24 lg:self-start'>
            <div className='rounded-lg border border-stone-200 bg-white p-6 shadow-sm shadow-stone-900/5'>
              <div className='mb-5 text-xs font-bold uppercase tracking-[0.18em] text-stone-400'>
                Pregled planera
              </div>
              <div className='flex justify-center'>
                <PlannerPreview
                  colorFrom={selectedColor.colorFrom}
                  colorTo={selectedColor.colorTo}
                  name={selectedType.name}
                  preview={selectedType.preview}
                  size='lg'
                />
              </div>

              {isYearlyPlanner && (
                <div className='mt-5 rounded-lg bg-amber-50 p-4 text-sm text-stone-700'>
                  <div className='flex items-center gap-2 font-bold text-stone-900'>
                    <CalendarDays
                      aria-hidden='true'
                      className='h-4 w-4 text-amber-700'
                    />
                    Praznici za {config.year}
                  </div>
                  <p className='mt-2 text-stone-500'>
                    {holidayStatus === 'loading' &&
                      'Učitavanje državnih praznika...'}
                    {holidayStatus === 'success' &&
                      `Uključeno je ${holidays.length} praznika za Srbiju.`}
                    {holidayStatus === 'error' &&
                      'Praznici trenutno nisu dostupni.'}
                  </p>
                </div>
              )}

              {isBusinessPlanner && (
                <div className='mt-5 rounded-lg bg-violet-50 p-4 text-sm text-stone-700'>
                  <div className='flex items-center gap-2 font-bold text-stone-900'>
                    <Clock3
                      aria-hidden='true'
                      className='h-4 w-4 text-violet-700'
                    />
                    {selectedBusinessTimezone.label}
                  </div>
                  <p className='mt-2 text-stone-500'>
                    {businessTimeStatus === 'loading' &&
                      'Učitavanje vremenske zone...'}
                    {businessTimeStatus === 'success' &&
                      businessTime &&
                      `Nedelja ${businessTime.weekNumber}, UTC ${businessTime.utcOffset}.`}
                    {businessTimeStatus === 'error' &&
                      'Vremenska zona trenutno nije dostupna.'}
                  </p>
                </div>
              )}

              <div className='mt-6'>
                <PriceSummary priceBreakdown={priceBreakdown} />
              </div>

              <button
                className='mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-amber-600 px-5 text-sm font-bold text-white shadow-lg shadow-amber-600/15 transition hover:-translate-y-0.5 hover:bg-amber-700 focus:outline-none focus:ring-4 focus:ring-amber-100'
                onClick={handleSavePlanner}
                type='button'
              >
                <Save aria-hidden='true' className='h-4 w-4' />
                Sačuvaj u profilu
              </button>
            </div>
          </aside>

          <div className='space-y-6'>
            <section className='rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
              <h2 className={optionSectionTitleClass}>
                <Sparkles aria-hidden='true' className='h-4 w-4 text-amber-600' />
                Tip planera
              </h2>
              <div className='grid gap-3 sm:grid-cols-2 xl:grid-cols-3'>
                {plannerTypes.map((plannerType) => (
                  <SelectionButton
                    description={`${plannerType.basePrice.toLocaleString('sr-RS')} din`}
                    key={plannerType.id}
                    label={plannerType.name}
                    onClick={() => handleTypeChange(plannerType.id)}
                    selected={plannerType.id === selectedType.id}
                  />
                ))}
              </div>
            </section>

            {isYearlyPlanner && (
              <section className='rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
                <h2 className={optionSectionTitleClass}>
                  <CalendarDays
                    aria-hidden='true'
                    className='h-4 w-4 text-amber-600'
                  />
                  Godina i praznici
                </h2>
                <div className='grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)]'>
                  <label className='block'>
                    <span className='mb-2 block text-sm font-semibold text-stone-700'>
                      Godina planera
                    </span>
                    <select
                      className='h-12 w-full rounded-lg border border-stone-200 bg-stone-50 px-4 text-sm font-semibold text-stone-900 outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100'
                      onChange={(event) =>
                        updateConfig({ year: Number(event.target.value) })
                      }
                      value={config.year}
                    >
                      {yearOptions.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className='rounded-lg bg-stone-50 p-4'>
                    {holidayStatus === 'loading' && (
                      <div className='flex items-center gap-2 text-sm font-semibold text-stone-600'>
                        <LoaderCircle
                          aria-hidden='true'
                          className='h-4 w-4 animate-spin'
                        />
                        Učitavanje praznika za Srbiju...
                      </div>
                    )}

                    {holidayStatus === 'error' && (
                      <p className='text-sm font-semibold text-red-600'>
                        Nismo uspeli da povučemo praznike. Planer možeš sačuvati i
                        bez njih.
                      </p>
                    )}

                    {holidayStatus === 'success' && (
                      <>
                        <p className='text-sm font-semibold text-stone-900'>
                          {holidays.length} praznika će biti sačuvano uz ovaj
                          godišnji planer.
                        </p>
                        <div className='mt-3 grid max-h-56 gap-2 overflow-y-auto pr-1 sm:grid-cols-2'>
                          {holidays.map((holiday) => (
                            <div
                              className='rounded-lg bg-white px-3 py-2 text-sm'
                              key={`${holiday.date}-${holiday.localName}`}
                            >
                              <div className='font-bold text-stone-900'>
                                {holiday.localName}
                              </div>
                              <div className='text-xs text-stone-500'>
                                {formatHolidayDate(holiday.date)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </section>
            )}

            {isBusinessPlanner && (
              <section className='rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
                <h2 className={optionSectionTitleClass}>
                  <BriefcaseBusiness
                    aria-hidden='true'
                    className='h-4 w-4 text-amber-600'
                  />
                  Poslovna vremenska zona
                </h2>
                <div className='grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]'>
                  <label className='block'>
                    <span className='mb-2 block text-sm font-semibold text-stone-700'>
                      Primarno tržište
                    </span>
                    <select
                      className='h-12 w-full rounded-lg border border-stone-200 bg-stone-50 px-4 text-sm font-semibold text-stone-900 outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100'
                      onChange={(event) =>
                        updateConfig({ businessTimezone: event.target.value })
                      }
                      value={config.businessTimezone}
                    >
                      {businessTimezoneOptions.map((timezoneOption) => (
                        <option
                          key={timezoneOption.timezone}
                          value={timezoneOption.timezone}
                        >
                          {timezoneOption.label} · {timezoneOption.note}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className='rounded-lg bg-stone-50 p-4'>
                    {businessTimeStatus === 'loading' && (
                      <div className='flex items-center gap-2 text-sm font-semibold text-stone-600'>
                        <LoaderCircle
                          aria-hidden='true'
                          className='h-4 w-4 animate-spin'
                        />
                        Učitavanje podataka iz WorldTimeAPI-ja...
                      </div>
                    )}

                    {businessTimeStatus === 'error' && (
                      <p className='text-sm font-semibold text-red-600'>
                        Nismo uspeli da povučemo vremensku zonu. Planer možeš
                        sačuvati i bez ovog podatka.
                      </p>
                    )}

                    {businessTimeStatus === 'success' && businessTime && (
                      <div className='grid gap-3 sm:grid-cols-3'>
                        <div className='rounded-lg bg-white p-3'>
                          <Globe2
                            aria-hidden='true'
                            className='mb-2 h-4 w-4 text-violet-700'
                          />
                          <p className='text-xs font-semibold uppercase text-stone-400'>
                            Zona
                          </p>
                          <p className='mt-1 text-sm font-bold text-stone-900'>
                            {businessTime.abbreviation}
                          </p>
                        </div>
                        <div className='rounded-lg bg-white p-3'>
                          <Clock3
                            aria-hidden='true'
                            className='mb-2 h-4 w-4 text-violet-700'
                          />
                          <p className='text-xs font-semibold uppercase text-stone-400'>
                            Lokalno vreme
                          </p>
                          <p className='mt-1 text-sm font-bold text-stone-900'>
                            {formatBusinessTime(
                              businessTime.datetime,
                              businessTime.timezone,
                            )}
                          </p>
                        </div>
                        <div className='rounded-lg bg-white p-3'>
                          <CalendarDays
                            aria-hidden='true'
                            className='mb-2 h-4 w-4 text-violet-700'
                          />
                          <p className='text-xs font-semibold uppercase text-stone-400'>
                            Nedelja
                          </p>
                          <p className='mt-1 text-sm font-bold text-stone-900'>
                            {businessTime.weekNumber}. nedelja
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            )}

            <section className='rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
              <h2 className={optionSectionTitleClass}>
                <Image aria-hidden='true' className='h-4 w-4 text-amber-600' />
                Naslovna strana
              </h2>
              <div className='grid gap-3 sm:grid-cols-2 xl:grid-cols-3'>
                {coverOptions.map((cover) => (
                  <SelectionButton
                    key={cover.id}
                    label={cover.label}
                    onClick={() => updateConfig({ coverId: cover.id })}
                    price={cover.price}
                    selected={config.coverId === cover.id}
                  />
                ))}
              </div>
            </section>

            <section className='rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
              <h2 className={optionSectionTitleClass}>
                <Palette aria-hidden='true' className='h-4 w-4 text-amber-600' />
                Boja korica
              </h2>
              <div className='flex flex-wrap gap-3'>
                {colorOptions.map((color) => (
                  <button
                    aria-label={color.label}
                    className={`size-12 rounded-full border-4 transition hover:scale-105 ${
                      config.colorId === color.id
                        ? 'border-stone-900'
                        : 'border-white shadow-sm shadow-stone-900/20'
                    }`}
                    key={color.id}
                    onClick={() => updateConfig({ colorId: color.id })}
                    style={{
                      background: `linear-gradient(135deg, ${color.colorFrom}, ${color.colorTo})`,
                    }}
                    title={`${color.label} ${
                      color.price > 0
                        ? `+${color.price.toLocaleString('sr-RS')} din`
                        : ''
                    }`}
                    type='button'
                  />
                ))}
              </div>
              <p className='mt-3 text-sm font-semibold text-stone-700'>
                {selectedColor.label}
                {selectedColor.price > 0 &&
                  ` · +${selectedColor.price.toLocaleString('sr-RS')} din`}
              </p>
            </section>

            <section className='rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
              <h2 className={optionSectionTitleClass}>
                <Ruler aria-hidden='true' className='h-4 w-4 text-amber-600' />
                Format papira
              </h2>
              <div className='grid gap-3 sm:grid-cols-3'>
                {formatOptions.map((format) => (
                  <SelectionButton
                    key={format.id}
                    label={format.id}
                    description={format.label.replace(`${format.id} `, '')}
                    onClick={() => updateConfig({ formatId: format.id })}
                    price={format.price}
                    selected={config.formatId === format.id}
                  />
                ))}
              </div>
            </section>

            <section className='rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
              <h2 className={optionSectionTitleClass}>
                <FileText aria-hidden='true' className='h-4 w-4 text-amber-600' />
                Broj stranica
              </h2>
              <div className='flex flex-col gap-4 sm:flex-row sm:items-center'>
                <input
                  className='w-full accent-stone-900'
                  max='400'
                  min='60'
                  onChange={(event) =>
                    updateConfig({ pages: Number(event.target.value) })
                  }
                  step='20'
                  type='range'
                  value={config.pages}
                />
                <div className='flex min-h-12 min-w-28 items-center justify-center rounded-lg bg-stone-900 px-4 text-sm font-bold text-white'>
                  {config.pages} str
                </div>
              </div>
              <div className='mt-2 flex justify-between text-xs text-stone-400'>
                <span>60 str</span>
                <span>120 str uključeno</span>
                <span>400 str</span>
              </div>
            </section>

            <section className='rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
              <h2 className={optionSectionTitleClass}>
                <ScrollText
                  aria-hidden='true'
                  className='h-4 w-4 text-amber-600'
                />
                Tip papira
              </h2>
              <div className='grid gap-3 sm:grid-cols-2 xl:grid-cols-4'>
                {paperOptions.map((paper) => (
                  <SelectionButton
                    description={paper.note}
                    key={paper.id}
                    label={paper.label}
                    onClick={() => updateConfig({ paperId: paper.id })}
                    price={paper.price}
                    selected={config.paperId === paper.id}
                  />
                ))}
              </div>
            </section>

            <section className='rounded-lg border border-stone-200 bg-white p-5 shadow-sm shadow-stone-900/5'>
              <h2 className={optionSectionTitleClass}>
                <CirclePlus
                  aria-hidden='true'
                  className='h-4 w-4 text-amber-600'
                />
                Dodatne opcije
              </h2>
              <div className='grid gap-3 sm:grid-cols-2 xl:grid-cols-3'>
                {extraOptions.map((extra) => (
                  <SelectionButton
                    key={extra.id}
                    label={extra.label}
                    onClick={() => toggleExtra(extra.id)}
                    price={extra.price}
                    selected={config.extraIds.includes(extra.id)}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
};

export default MakePlanner;
