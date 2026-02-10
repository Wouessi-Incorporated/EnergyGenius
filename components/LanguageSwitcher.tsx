
'use client';
import {usePathname, useRouter} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';

export default function LanguageSwitcher(){
  const locale = useLocale();
  const t = useTranslations('common');
  const router = useRouter();
  const pathname = usePathname();

  const go = (nextLocale: 'en'|'fr') => {
    const parts = (pathname || '/').split('/').filter(Boolean);
    if(parts.length === 0) return router.push('/' + nextLocale);
    parts[0] = nextLocale;
    router.push('/' + parts.join('/'));
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">{t('language')}:</span>
      <button className={`px-3 py-1 rounded-md border text-sm ${locale==='en' ? 'bg-egGrey border-egNavy' : 'border-gray-300'}`} onClick={() => go('en')}>EN</button>
      <button className={`px-3 py-1 rounded-md border text-sm ${locale==='fr' ? 'bg-egGrey border-egNavy' : 'border-gray-300'}`} onClick={() => go('fr')}>FR</button>
    </div>
  );
}
