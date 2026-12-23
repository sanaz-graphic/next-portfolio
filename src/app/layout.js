import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata = {
  metadataBase: new URL('https://sanaz-graphic.github.io/next-portfolio'),
  title: {
    default: 'ساناز | طراح گرافیک و برنامه‌نویس فرانت‌اند',
    template: '%s | ساناز',
  },
  description:
    'پورتفولیوی ساناز، فارغ‌التحصیل گرافیک و برنامه‌نویس فرانت‌اند. طراحی رابط کاربری، توسعه وب‌سایت با React و Next.js و طراحی گرافیک حرفه‌ای.',
  keywords: [
    'ساناز',
    'طراح گرافیک',
    'برنامه‌نویس فرانت‌اند',
    'طراحی وب‌سایت',
    'طراحی رابط کاربری',
    'React',
    'Next.js',
    'Tailwind CSS',
    'فریلنسر',
    'پورتفولیو',
  ],
  authors: [{ name: 'ساناز' }],
  creator: 'ساناز',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: '/',
    siteName: 'پورتفولیوی ساناز',
    title: 'ساناز | طراح گرافیک و برنامه‌نویس فرانت‌اند',
    description:
      'ترکیب هنر گرافیک و کدنویسی برای ساخت تجربه‌های دیجیتال ماندگار. مشاهده نمونه‌کارها و خدمات ساناز.',
    images: [
      {
        url: '/next-portfolio/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ساناز - طراح گرافیک و برنامه‌نویس فرانت‌اند',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ساناز | طراح گرافیک و برنامه‌نویس فرانت‌اند',
    description:
      'ترکیب هنر گرافیک و کدنویسی برای ساخت تجربه‌های دیجیتال ماندگار.',
    images: ['/next-portfolio/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}