
'use client';
import Link from 'next/link';
import {useLocale, useTranslations} from 'next-intl';
import {useState} from 'react';
import Logo from './Logo';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header(){
  const t = useTranslations('nav');
  const cta = useTranslations('cta');
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  const NavLink = ({href, label}:{href:string; label:string}) => (
    <Link className="text-sm font-semibold text-egDark hover:text-egBlue" href={`/${locale}${href}`} onClick={() => setOpen(false)}>{label}</Link>
  );

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="container-eg py-4 flex items-center justify-between gap-3">
        <Link href={`/${locale}`} className="shrink-0"><Logo /></Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink href="" label={t('home')} />
          <NavLink href="/how-it-works" label={t('how')} />
          <NavLink href="/pricing" label={t('pricing')} />
          <NavLink href="/testimonials" label={t('testimonials')} />
          <NavLink href="/partners" label={t('partners')} />
          <NavLink href="/contact" label={t('contact')} />
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <LanguageSwitcher />
          <Link className="btn-primary" href={`/${locale}/checkout`}>{cta('getReport')}</Link>
        </div>

        <button className="md:hidden px-3 py-2 rounded-md border" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="container-eg py-4 flex flex-col gap-3">
            <NavLink href="" label={t('home')} />
            <NavLink href="/how-it-works" label={t('how')} />
            <NavLink href="/pricing" label={t('pricing')} />
            <NavLink href="/testimonials" label={t('testimonials')} />
            <NavLink href="/partners" label={t('partners')} />
            <NavLink href="/contact" label={t('contact')} />
            <div className="pt-2 flex items-center justify-between">
              <LanguageSwitcher />
              <Link className="btn-primary" href={`/${locale}/checkout`} onClick={() => setOpen(false)}>{cta('getReport')}</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
