
'use client';
import {useTranslations} from 'next-intl';
import {useState} from 'react';

export default function Contact(){
  const t = useTranslations('contact');
  const [sent, setSent] = useState(false);

  return (
    <main className="container-eg py-16">
      <h1 className="text-4xl font-black text-egDark">{t('title')}</h1>
      <p className="mt-3 text-gray-700">{t('subtitle')}</p>
      {!sent ? (
        <form className="mt-8 grid gap-4 max-w-xl" onSubmit={(e)=>{e.preventDefault(); setSent(true);}}>
          <div><div className="label mb-2">Name</div><input className="input" required /></div>
          <div><div className="label mb-2">Email</div><input className="input" required type="email" /></div>
          <div><div className="label mb-2">Message</div><textarea className="input min-h-[140px]" required /></div>
          <button className="btn-primary w-fit" type="submit">{t('send')}</button>
        </form>
      ) : (
        <div className="mt-8 card p-6 max-w-xl"><div className="font-black text-egDark">Message sent</div></div>
      )}
    </main>
  );
}
