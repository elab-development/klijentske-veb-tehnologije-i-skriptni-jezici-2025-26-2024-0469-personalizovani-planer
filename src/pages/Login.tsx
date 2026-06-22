import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { BookOpen, LockKeyhole, LogIn, Mail } from 'lucide-react';
import { toast } from 'react-toastify';

import { useAuth } from '../contexts/useAuth';

const plannerLines = [
  '',
  'short',
  'medium',
  'short',
  '',
  'medium',
  'short',
  '',
];

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { currentUser, login } = useAuth();
  const navigate = useNavigate();

  if (currentUser) {
    return <Navigate replace to='/profile' />;
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      toast.error('Unesite email adresu i lozinku pre prijave.');
      return;
    }

    const loggedInUser = login(email, password);

    if (!loggedInUser) {
      toast.error('Korisnik sa unetim podacima ne postoji.');
      return;
    }

    toast.success(`Dobrodošli, ${loggedInUser.name}!`);
    navigate('/profile');
  };

  return (
    <main className='min-h-screen bg-stone-50 text-stone-900'>
      <div className='grid min-h-screen lg:grid-cols-[minmax(0,1fr)_480px]'>
        <section className='relative hidden min-h-screen overflow-hidden bg-linear-to-br from-stone-900 via-stone-800 to-stone-950 px-10 py-16 lg:flex lg:items-center lg:justify-center'>
          <div className='absolute -right-24 -top-24 h-96 w-96 rounded-full bg-amber-300/10' />
          <div className='absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-violet-200/10' />

          <div className='relative z-10 flex max-w-sm flex-col items-center text-center'>
            <div className='mb-8 h-70 w-55 overflow-hidden rounded-2xl shadow-2xl shadow-black/50'>
              <div className='flex h-full flex-col bg-linear-to-br from-rose-200 to-violet-200 px-4 py-5'>
                <div className='mb-2 h-1.5 w-3/5 rounded-full bg-stone-900/15' />
                <p className='mb-4 font-serif text-xs text-stone-700/70'>
                  2026 Godišnji planer
                </p>
                <div className='flex flex-1 flex-col gap-1.5'>
                  {plannerLines.map((line, index) => (
                    <div
                      className={`h-1 rounded-full bg-stone-900/10 ${
                        line === 'short'
                          ? 'w-3/5'
                          : line === 'medium'
                            ? 'w-4/5'
                            : 'w-full'
                      }`}
                      key={`${line}-${index}`}
                    />
                  ))}
                </div>
                <div className='mt-3 h-8 w-8 rounded-full bg-amber-300/60' />
              </div>
            </div>

            <h1 className='font-serif text-4xl leading-tight text-white'>
              Dizajniraj planer koji odgovara tebi
            </h1>
            <p className='mt-4 max-w-xs text-sm leading-7 text-white/60'>
              Personalizuj svaki detalj, od naslovne strane do rasporeda
              stranica. Tvoj stil, tvoja organizacija.
            </p>
          </div>
        </section>

        <section className='flex min-h-screen items-center justify-center bg-white px-6 py-10 sm:px-10 lg:px-14'>
          <form className='w-full max-w-md' onSubmit={handleSubmit}>
            <div className='mb-9'>
              <Link
                aria-label='PlanerCraft početna'
                className='mb-7 flex items-center gap-2 font-serif text-2xl font-bold'
                to='/'
              >
                <span className='flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-white'>
                  <BookOpen aria-hidden='true' className='h-4 w-4' />
                </span>
                Planer<span className='text-amber-600'>Craft</span>
              </Link>

              <h2 className='font-serif text-3xl text-stone-900'>
                Dobrodošao nazad
              </h2>
              <p className='mt-2 text-sm leading-6 text-stone-400'>
                Prijavi se i nastavi sa kreiranjem svog idealnog planera.
              </p>
            </div>

            <div className='space-y-5'>
              <label className='block' htmlFor='login-email'>
                <span className='mb-2 block text-sm font-semibold text-stone-600'>
                  Email adresa
                </span>
                <span className='relative block'>
                  <Mail
                    aria-hidden='true'
                    className='pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400'
                  />
                  <input
                    className='h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 pl-11 text-sm text-stone-900 outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100'
                    id='login-email'
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder='Unesi email adresu'
                    type='email'
                    value={email}
                  />
                </span>
              </label>

              <label className='block' htmlFor='login-password'>
                <span className='mb-2 block text-sm font-semibold text-stone-600'>
                  Lozinka
                </span>
                <span className='relative block'>
                  <LockKeyhole
                    aria-hidden='true'
                    className='pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400'
                  />
                  <input
                    className='h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 pl-11 text-sm text-stone-900 outline-none transition focus:border-violet-300 focus:bg-white focus:ring-4 focus:ring-violet-100'
                    id='login-password'
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder='Unesi lozinku'
                    type='password'
                    value={password}
                  />
                </span>
              </label>
            </div>

            <button
              className='mt-7 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 px-5 text-sm font-semibold text-white shadow-lg shadow-stone-900/15 transition hover:-translate-y-0.5 hover:bg-stone-700 focus:outline-none focus:ring-4 focus:ring-stone-200'
              type='submit'
            >
              <LogIn aria-hidden='true' className='h-4 w-4' />
              Prijavi se
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Login;
