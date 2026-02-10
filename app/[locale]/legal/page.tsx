
'use client';
import {useTranslations} from 'next-intl';
export default function Legal(){ const t = useTranslations('legal'); return (<main className="container-eg py-16"><h1 className="text-4xl font-black text-egDark">{t('title')}</h1><p className="mt-6 text-gray-700">{t('disclaimer')}</p></main>); }
