import { useRouter } from 'next/router';
import { Globe } from 'react-feather';
import Cookies from 'js-cookie';

const LanguageSwitcher = () => {
  const router = useRouter();
  const { pathname, asPath, query } = router;

  const changeLanguage = (lang) => {
    Cookies.set('lang', lang, { expires: 365 });
    router.push({ pathname, query }, asPath, { locale: lang });
  };

  return (
    <div className="language-switcher">
      <button onClick={() => changeLanguage('ar')} className={router.locale === 'ar' ? 'active' : ''}>
        العربية
      </button>
      <span>|</span>
      <button onClick={() => changeLanguage('en')} className={router.locale === 'en' ? 'active' : ''}>
        English
      </button>
      <Globe size={16} />
      
      <style jsx>{`
        .language-switcher {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-left: 1rem;
        }
        button {
          background: none;
          border: none;
          color: var(--white);
          cursor: pointer;
          font-size: 0.9rem;
          padding: 0.2rem 0.5rem;
        }
        button.active {
          color: var(--secondary-color);
          font-weight: bold;
        }
        span {
          color: var(--white);
          opacity: 0.6;
        }
      `}</style>
    </div>
  );
};

export default LanguageSwitcher;