
'use client';
import {useTranslations, useLocale} from 'next-intl';
import Link from 'next/link';

export default function HowItWorks(){
  const t = useTranslations('how');
  const cta = useTranslations('cta');
  const locale = useLocale();
  const steps = t.raw('steps') as Array<{t:string; d:string}>;

  return (
    <main className="container-eg py-16">
      <h1 className="text-4xl font-black text-egDark">{t('title')}</h1>
      <div className="mt-10 grid md:grid-cols-4 gap-5">
        {steps.map((s, i) => (
          <div key={i} className="card p-6">
            <div className="badge mb-3">Step {i+1}</div>
            <div className="font-black text-egDark">{s.t}</div>
            <div className="text-sm text-gray-700 mt-2 leading-relaxed">{s.d}</div>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <Link className="btn-primary" href={`/${locale}/checkout`}>{cta('getReport')}</Link>
      </div>
    </main>
  );
}
