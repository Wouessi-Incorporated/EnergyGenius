
'use client';
import {useTranslations, useLocale} from 'next-intl';
import {useState} from 'react';
import Link from 'next/link';

export default function Questionnaire(){
  const t = useTranslations('questionnaire');
  const locale = useLocale();
  const [done, setDone] = useState(false);

  return (
    <main className="container-eg py-16">
      <h1 className="text-4xl font-black text-egDark">{t('title')}</h1>
      <p className="mt-3 text-gray-700 max-w-3xl">{t('subtitle')}</p>

      {!done ? (
        <form className="mt-10 grid gap-4 max-w-2xl" onSubmit={(e)=>{e.preventDefault(); setDone(true);}}>
          <div className="grid md:grid-cols-2 gap-4">
            <div><div className="label mb-2">Full name</div><input className="input" required /></div>
            <div><div className="label mb-2">Email</div><input className="input" required type="email" /></div>
          </div>
          <div><div className="label mb-2">Essential loads</div><textarea className="input min-h-[140px]" required placeholder="List appliances + hours/day..." /></div>
          <button className="btn-primary w-fit" type="submit">{t('submit')}</button>
        </form>
      ) : (
        <div className="mt-10 card p-6 max-w-2xl">
          <div className="font-black text-egDark">Questionnaire received</div>
          <p className="text-sm text-gray-700 mt-2">Submission confirmed.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="btn-primary" href={`/${locale}/report-preview`}>See report preview</Link>
            <Link className="btn-secondary" href={`/${locale}/pricing`}>Back to pricing</Link>
          </div>
        </div>
      )}
    </main>
  );
}
