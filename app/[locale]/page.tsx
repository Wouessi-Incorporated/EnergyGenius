
'use client';
import Link from 'next/link';
import {useLocale, useTranslations} from 'next-intl';

export default function Home(){
  const locale = useLocale();
  const t = useTranslations('home');
  const cta = useTranslations('cta');
  const brand = useTranslations('brand');
  const video = useTranslations('video');

  return (
    <main>
      <section className="bg-gradient-to-b from-egGrey to-white">
        <div className="container-eg py-16 md:py-20">
          <div className="badge mb-5">{brand('tagline')}</div>
          <h1 className="text-4xl md:text-6xl font-black text-egDark leading-tight">{t('heroTitle')}</h1>
          <p className="mt-5 text-lg md:text-xl text-gray-700 max-w-3xl">{t('heroSubtitle')}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn-primary" href={`/${locale}/checkout`}>{cta('getReport')}</Link>
            <Link className="btn-secondary" href={`/${locale}/how-it-works`}>{cta('startNow')}</Link>
            <a className="btn-secondary" href="#" aria-label="WhatsApp">{cta('talkWhatsApp')}</a>
          </div>

          <div className="mt-10 card p-6">
            <div className="font-black text-egDark">{video('title')}</div>
            <div className="text-sm text-gray-600 mt-2">{video('placeholder')}</div>
            <div className="mt-4 aspect-video rounded-xl bg-gray-100 border flex items-center justify-center text-gray-500">
              Video placeholder
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
