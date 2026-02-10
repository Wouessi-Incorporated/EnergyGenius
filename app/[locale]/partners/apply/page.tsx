
'use client';
import {useState} from 'react';
import {useLocale} from 'next-intl';
import Link from 'next/link';

export default function PartnerApply(){
  const locale = useLocale();
  const [sent, setSent] = useState(false);

  return (
    <main className="container-eg py-16">
      <h1 className="text-4xl font-black text-egDark">Partner Application</h1>
      {!sent ? (
        <form className="mt-8 grid gap-4 max-w-xl" onSubmit={(e)=>{e.preventDefault(); setSent(true);}}>
          <div><div className="label mb-2">Name</div><input className="input" required /></div>
          <div><div className="label mb-2">Email</div><input className="input" required type="email" /></div>
          <button className="btn-primary w-fit" type="submit">Submit</button>
        </form>
      ) : (
        <div className="mt-8 card p-6 max-w-xl">
          <div className="font-black text-egDark">Application received</div>
          <Link className="btn-secondary mt-5 inline-flex" href={`/${locale}/partners`}>Back</Link>
        </div>
      )}
    </main>
  );
}
