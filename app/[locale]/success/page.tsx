
'use client';
import {useTranslations, useLocale} from 'next-intl';
import Link from 'next/link';

export default function Success(){
  const t = useTranslations('success');
  const locale = useLocale();
  return (
    <main className="container-eg py-16">
      <div className="card p-8 max-w-2xl">
        <h1 className="text-4xl font-black text-egDark">{t('title')}</h1>
        <p className="mt-3 text-gray-700">{t('subtitle')}</p>
        <Link className="btn-primary mt-8 inline-flex" href={`/${locale}/questionnaire`}>{t('go')}</Link>
      </div>
    </main>
  );
}
