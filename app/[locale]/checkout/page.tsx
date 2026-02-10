
'use client';
import {useLocale, useTranslations} from 'next-intl';
import {useState} from 'react';
import {PRICING} from '@/lib/pricing';

export default function Checkout(){
  const t = useTranslations('checkout');
  const locale = useLocale();
  const [plan, setPlan] = useState<keyof typeof PRICING>('SME');

  return (
    <main className="container-eg py-16">
      <h1 className="text-4xl font-black text-egDark">{t('title')}</h1>
      <p className="mt-3 text-gray-700 max-w-2xl">{t('subtitle')}</p>

      <div className="mt-10 grid md:grid-cols-2 gap-8">
        <div className="card p-6">
          <div className="font-black text-egDark">Select plan</div>
          <div className="mt-4 grid gap-3">
            {Object.keys(PRICING).map((k) => {
              const key = k as keyof typeof PRICING;
              const active = plan === key;
              return (
                <button key={k} className={`text-left p-4 rounded-xl border ${active ? 'border-egBlue bg-egGrey' : 'border-gray-200'}`} onClick={() => setPlan(key)}>
                  <div className="font-bold">{PRICING[key].label}</div>
                  <div className="text-sm text-gray-700 mt-1">ZAR {PRICING[key].amountZar.toLocaleString()}</div>
                </button>
              );
            })}
          </div>

          <form className="mt-6" action="/api/payfast/init" method="POST">
            <input type="hidden" name="plan" value={plan} />
            <button className="btn-primary w-full" type="submit">{t('payBtn')}</button>
          </form>

          <p className="text-xs text-gray-500 mt-3">Placeholder PayFast redirect.</p>
        </div>

        <div className="card p-6">
          <div className="font-black text-egDark">Next</div>
          <ol className="mt-4 text-sm text-gray-700 space-y-2 list-decimal pl-5">
            <li>Payment confirmation</li>
            <li>Questionnaire</li>
            <li>Report generation</li>
            <li>Email + WhatsApp notification</li>
          </ol>
          <div className="mt-6 text-sm text-gray-600">After payment you’ll be sent to /{locale}/success.</div>
        </div>
      </div>
    </main>
  );
}
