
'use client';
import Link from 'next/link';
import {useLocale} from 'next-intl';
import Logo from './Logo';

export default function Footer(){
  const locale = useLocale();
  return (
    <footer className="border-t border-gray-200 bg-white mt-16">
      <div className="container-eg py-10 grid md:grid-cols-3 gap-8">
        <div>
          <Logo />
          <p className="text-sm text-gray-600 mt-3">Educational advisory only. Consult qualified professionals for installation and compliance.</p>
        </div>
        <div>
          <div className="font-bold mb-3">Links</div>
          <div className="flex flex-col gap-2 text-sm">
            <Link href={`/${locale}/pricing`} className="hover:text-egBlue">Pricing</Link>
            <Link href={`/${locale}/how-it-works`} className="hover:text-egBlue">How it works</Link>
            <Link href={`/${locale}/partners`} className="hover:text-egBlue">Partners</Link>
            <Link href={`/${locale}/contact`} className="hover:text-egBlue">Contact</Link>
            <Link href={`/${locale}/legal`} className="hover:text-egBlue">Legal</Link>
          </div>
        </div>
        <div>
          <div className="font-bold mb-3">Social</div>
          <div className="flex flex-col gap-2 text-sm">
            <a className="hover:text-egBlue" href="#" target="_blank" rel="noreferrer">Facebook</a>
            <a className="hover:text-egBlue" href="#" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="hover:text-egBlue" href="#" target="_blank" rel="noreferrer">YouTube</a>
            <a className="hover:text-egBlue" href="#" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <div className="text-xs text-gray-500 mt-5">© {new Date().getFullYear()} EnergyGenius.Africa</div>
        </div>
      </div>
    </footer>
  );
}
