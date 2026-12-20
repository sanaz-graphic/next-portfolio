 import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export const metadata = {
  title: 'ساناز | طراح گرافیک و برنامه‌نویس فرانت‌اند',
  description: 'پورتفولیوی ساناز، طراح گرافیک و برنامه‌نویس فرانت‌اند',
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