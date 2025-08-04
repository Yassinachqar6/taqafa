import { useRouter } from 'next/router';
import Head from 'next/head';
import '../styles/globals.css';

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const isRTL = router.locale === 'ar';

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className={isRTL ? 'rtl' : 'ltr'}>
      <Head>
        <html lang={router.locale} dir={isRTL ? 'rtl' : 'ltr'} />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700&family=Poppins:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <Component {...pageProps} />
      
      <style jsx global>{`
        :root {
          --primary-color: #1a237e;
          --secondary-color: #00bcd4;
          --dark-blue: #0d1440;
          --light-blue: #e3f2fd;
          --white: #ffffff;
          --gray: #f5f5f5;
          --dark-gray: #333333;
        }
        
        * {
          box-sizing: border-box;
          padding: 0;
          margin: 0;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        body {
          background-color: var(--dark-blue);
          color: var(--white);
          line-height: 1.6;
          font-family: ${isRTL ? "'Tajawal', sans-serif" : "'Poppins', sans-serif"};
        }
        
        .rtl {
          text-align: right;
        }
        
        .ltr {
          text-align: left;
        }
      `}</style>
    </div>
  );
}

export default MyApp;