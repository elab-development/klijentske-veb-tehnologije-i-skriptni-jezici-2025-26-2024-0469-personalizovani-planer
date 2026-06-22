import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Home,
  LogOut,
  Menu,
  UserRound,
  WandSparkles,
  X,
} from 'lucide-react';
import { toast } from 'react-toastify';

import { useAuth } from '../contexts/useAuth';

const navigationItems = [
  {
    label: 'Početna',
    to: '/',
    end: true,
    icon: Home,
  },
  {
    label: 'Planeri',
    to: '/planners',
    icon: BookOpen,
  },
  {
    label: 'Kreiraj',
    to: '/make-planner',
    icon: WandSparkles,
  },
  {
    label: 'Profil',
    to: '/profile',
    icon: UserRound,
  },
];

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition',
    isActive
      ? 'bg-[#DDD5F0] text-[#5B4BAB]'
      : 'text-[#5C4E4A] hover:bg-[#DDD5F0] hover:text-[#5B4BAB]',
  ].join(' ');

const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition',
    isActive
      ? 'bg-[#DDD5F0] text-[#5B4BAB]'
      : 'text-[#5C4E4A] hover:bg-[#DDD5F0] hover:text-[#5B4BAB]',
  ].join(' ');

const NavigationMenu = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const userInitial = currentUser?.name.charAt(0).toUpperCase() ?? 'P';

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    toast.success('Uspešno ste se odjavili.');
    navigate('/login');
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className='fixed left-0 right-0 top-0 z-50 h-17.5 border-b border-[#EDE8E3] bg-[#FAF8F5]/90 text-[#2C2420] shadow-[0_2px_12px_rgba(44,36,32,0.07)] backdrop-blur-2xl'>
        <div className='mx-auto flex h-full max-w-6xl items-center justify-between gap-6 px-6'>
          <NavLink
            aria-label='PlanerCraft početna'
            className='flex items-center gap-2 font-serif text-[22px] font-bold'
            end
            onClick={closeMobileMenu}
            to='/'
          >
            <span className='flex size-8.5 items-center justify-center rounded-lg bg-[#2C2420] text-white'>
              <BookOpen aria-hidden='true' className='h-4 w-4' />
            </span>
            Planer<span className='text-[#D4A853]'>Craft</span>
          </NavLink>

          <nav
            aria-label='Glavna navigacija'
            className='hidden items-center gap-1 md:flex'
          >
            {navigationItems.map(({ end, icon: Icon, label, to }) => (
              <NavLink className={navLinkClass} end={end} key={to} to={to}>
                <Icon aria-hidden='true' className='h-4 w-4' />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className='flex items-center gap-2'>
            <NavLink
              aria-label='Profil'
              className='hidden size-10.5 items-center justify-center rounded-lg bg-[#F2D7D0] text-sm font-bold text-[#C4614E] transition hover:bg-[#E8B4A8] md:flex'
              title='Profil'
              to='/profile'
            >
              {userInitial}
            </NavLink>

            <button
              aria-label='Odjavi se'
              className='hidden size-10.5 items-center justify-center rounded-lg bg-[#EDE8E3] text-[#2C2420] transition hover:bg-[#DDD5F0] hover:text-[#5B4BAB] md:flex'
              onClick={handleLogout}
              title='Odjavi se'
              type='button'
            >
              <LogOut aria-hidden='true' className='h-4 w-4' />
            </button>

            <button
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Zatvori meni' : 'Otvori meni'}
              className='flex size-10.5 items-center justify-center rounded-lg bg-[#EDE8E3] text-[#2C2420] transition hover:bg-[#DDD5F0] md:hidden'
              onClick={() => setIsMobileMenuOpen((current) => !current)}
              type='button'
            >
              {isMobileMenuOpen ? (
                <X aria-hidden='true' className='h-5 w-5' />
              ) : (
                <Menu aria-hidden='true' className='h-5 w-5' />
              )}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <nav
          aria-label='Mobilna navigacija'
          className='fixed left-0 right-0 top-17.5 z-40 flex flex-col gap-1 border-b border-[#EDE8E3] bg-white px-6 py-4 shadow-[0_8px_32px_rgba(44,36,32,0.10)] md:hidden'
        >
          {navigationItems.map(({ end, icon: Icon, label, to }) => (
            <NavLink
              className={mobileNavLinkClass}
              end={end}
              key={to}
              onClick={closeMobileMenu}
              to={to}
            >
              <Icon aria-hidden='true' className='h-4 w-4' />
              <span>{label}</span>
            </NavLink>
          ))}

          <button
            className='mt-2 flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-[#5C4E4A] transition hover:bg-[#DDD5F0] hover:text-[#5B4BAB]'
            onClick={handleLogout}
            type='button'
          >
            <LogOut aria-hidden='true' className='h-4 w-4' />
            <span>Odjavi se</span>
          </button>
        </nav>
      )}
    </>
  );
};

export default NavigationMenu;
