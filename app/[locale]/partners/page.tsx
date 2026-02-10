
'use client';
import {useTranslations, useLocale} from 'next-intl';
import Link from 'next/link';

export default function Partners(){
  const t = useTranslations('partners');
  const locale = useLocale();
  return (
    <main className="container-eg py-16">
      <h1 className="text-4xl font-black text-egDark">{t('title')}</h1>
      <p className="mt-3 text-gray-700 max-w-3xl">{t('subtitle')}</p>
      <div className="mt-10">
        <Link className="btn-primary" href={`/${locale}/partners/apply`}>{t('apply')}</Link>
      </div>
    </main>
  );
}
