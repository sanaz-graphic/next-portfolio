import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata = {
  metadataBase: new URL('https://sanaz-graphic.github.io/next-portfolio'),
  title: {
    default: 'ساناز | طراح گرافیک و برنامه‌نویس فرانت‌اند',
    template: '%s | ساناز',
  },
  description: 'پورتفولیوی حرفه‌ای ساناز؛ ترکیبی از طراحی گرافیک، رابط کاربری (UI/UX) و توسعه فرانت‌اند با React و Next.js. آماده همکاری در پروژه‌های دورکاری و بین‌المللی.',
  keywords: [
    'ساناز',
    'طراح گرافیک',
    'برنامه‌نویس فرانت‌اند',
    'طراحی سایت',
    'React',
    'Next.js',
    'Tailwind CSS',
    'UI/UX',
    'فتوشاپ',
    'دورکاری',
  ],
  authors: [{ name: 'ساناز' }],
  creator: 'ساناز',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    url: 'https://sanaz-graphic.github.io/next-portfolio/',
    siteName: 'پورتفولیوی ساناز',
    title: 'ساناز | طراح گرافیک و برنامه‌نویس فرانت‌اند',
    description: 'طراحی رابط کاربری، توسعه وب‌سایت با Next.js و طراحی گرافیک حرفه‌ای.',
    images: [
      {
        url: 'https://sanaz-graphic.github.io/next-portfolio/profile-v2.jpg',
        width: 500,
        height: 500,
        alt: 'عکس پروفایل ساناز - طراح گرافیک و برنامه‌نویس فرانت‌اند',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'ساناز | طراح گرافیک و برنامه‌نویس فرانت‌اند',
    description: 'طراحی رابط کاربری، توسعه وب‌سایت با Next.js و طراحی گرافیک حرفه‌ای.',
    images: ['https://sanaz-graphic.github.io/next-portfolio/profile-v2.jpg'],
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