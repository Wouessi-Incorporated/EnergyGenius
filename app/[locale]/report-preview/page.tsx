
'use client';
import {useTranslations} from 'next-intl';

export default function ReportPreview(){
  const t = useTranslations('report');
  return (
    <main className="container-eg py-16">
      <h1 className="text-4xl font-black text-egDark">{t('title')}</h1>
      <p className="mt-3 text-gray-700 max-w-3xl">{t('subtitle')}</p>
      <div className="mt-10 card p-8">
        <div className="text-sm text-gray-500">EnergyGenius.Africa</div>
        <div className="mt-2 text-2xl font-black text-egDark">Executive summary</div>
        <p className="mt-2 text-sm text-gray-700 leading-relaxed">
          Preview only. Final reports generated after payment + questionnaire.
        </p>
      </div>
    </main>
  );
}
