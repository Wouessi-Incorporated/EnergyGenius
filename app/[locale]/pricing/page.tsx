
'use client';
import {useTranslations} from 'next-intl';
import Link from 'next/link';
import {useLocale} from 'next-intl';

export default function Pricing(){
  const t = useTranslations('pricing');
  const locale = useLocale();
  return (
    <main className="container-eg py-16">
      <h1 className="text-4xl font-black text-egDark">{t('title')}</h1>
      <p className="mt-3 text-gray-700 max-w-3xl">{t('subtitle')}</p>
      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <div className="card p-6"><div className="font-black">{t('planHome')}</div><div className="text-3xl font-black mt-2">{t('homePrice')}</div><Link className="btn-primary mt-6 inline-flex w-full justify-center" href={`/${locale}/checkout`}>Get Report</Link></div>
        <div className="card p-6 border-egBlue shadow-md"><div className="badge mb-4">Most popular</div><div className="font-black">{t('planSME')}</div><div className="text-3xl font-black mt-2">{t('smePrice')}</div><Link className="btn-primary mt-6 inline-flex w-full justify-center" href={`/${locale}/checkout`}>Get Report</Link></div>
        <div className="card p-6"><div className="font-black">{t('planClinic')}</div><div className="text-3xl font-black mt-2">{t('clinicPrice')}</div><Link className="btn-primary mt-6 inline-flex w-full justify-center" href={`/${locale}/checkout`}>Get Report</Link></div>
      </div>
    </main>
  );
}
