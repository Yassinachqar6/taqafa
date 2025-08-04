import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { Menu, X, Globe } from 'react-feather';
import LanguageSwitcher from './LanguageSwitcher';
import { useTranslation } from 'next-i18next';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const { t } = useTranslation('header');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('stories'), path: '#stories' },
    { name: t('questions'), path: '#questions' },
    { name: t('map'), path: '#map' },
    { name: t('videos'), path: '#videos' },
  ];

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <Link href="/" passHref>
          <motion.a 
            className="logo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Globe size={28} />
            <span>{t('title')}</span>
          </motion.a>
        </Link>

        <div className="nav-wrapper">
          <nav className={`nav ${isOpen ? 'open' : ''}`}>
            <ul>
              {navLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link href={link.path} locale={router.locale}>
                    <a 
                      className={router.asPath === link.path ? 'active' : ''}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </a>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          <LanguageSwitcher />
        </div>

        <button 
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <style jsx>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background-color: rgba(26, 35, 126, 0.9);
          backdrop-filter: blur(10px);
          z-index: 1000;
          transition: all 0.3s ease;
        }
        
        .header.scrolled {
          background-color: rgba(13, 20, 64, 0.95);
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 2rem;
        }
        
        .nav-wrapper {
          display: flex;
          align-items: center;
        }
        
        .logo {
          display: flex;
          align-items: center;
          font-size: 1.5rem;
          font-weight: bold;
          color: var(--white);
          text-decoration: none;
        }
        
        .logo span {
          margin-right: 0.5rem;
        }
        
        .nav {
          display: flex;
        }
        
        .nav ul {
          display: flex;
          list-style: none;
        }
        
        .nav li {
          margin-right: 1.5rem;
        }
        
        .nav a {
          color: var(--white);
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s;
          position: relative;
        }
        
        .nav a:hover,
        .nav a.active {
          color: var(--secondary-color);
        }
        
        .nav a.active:after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 100%;
          height: 2px;
          background-color: var(--secondary-color);
        }
        
        .menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--white);
          cursor: pointer;
        }
        
        @media (max-width: 768px) {
          .nav {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background-color: var(--dark-blue);
            flex-direction: column;
            align-items: center;
            padding: 2rem 0;
            clip-path: circle(0px at 90% -10%);
            transition: all 0.5s ease-out;
          }
          
          .nav.open {
            clip-path: circle(1000px at 90% -10%);
          }
          
          .nav ul {
            flex-direction: column;
            align-items: center;
          }
          
          .nav li {
            margin: 1rem 0;
          }
          
          .menu-toggle {
            display: block;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;