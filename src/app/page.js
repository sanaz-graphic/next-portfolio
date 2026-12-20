 import Link from 'next/link';
import Image from 'next/image';
import { Code2, Palette, Layout, Sparkles, Send } from 'lucide-react';

export default function Home() {
  const skills = [
    { name: 'HTML', level: 'پیشرفته' },
    { name: 'CSS', level: 'پیشرفته' },
    { name: 'JavaScript', level: 'متوسط' },
    { name: 'React', level: 'متوسط' },
    { name: 'Tailwind', level: 'متوسط' },
    { name: 'Photoshop', level: 'پیشرفته' },
  ];

  const services = [
    {
      icon: Layout,
      title: 'طراحی رابط کاربری و وب‌سایت',
      desc: 'طراحی صفحات مدرن، واکنش‌گرا (Responsive) و چشم‌نواز متناسب با هویت برند شما.',
    },
    {
      icon: Code2,
      title: 'توسعه فرانت‌اند با React و Next.js',
      desc: 'پیاده‌سازی کدنویسی سریع، بهینه و استاندارد وب‌سایت‌ها و اپلیکیشن‌های تحت وب.',
    },
    {
      icon: Palette,
      title: 'طراحی گرافیک و هویت بصری',
      desc: 'طراحی بنر، پوستر، رابط کاربری و المان‌های گرافیکی با فتوشاپ و ابزارهای حرفه‌ای.',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* بخش معرفی */}
      <section className="min-h-[85vh] flex items-center justify-center px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          
          <div className="flex-1 text-center md:text-right">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-4">
              سلام! من <span className="text-[#1E2A38]">ساناز</span> هستم
            </h1>
            <h2 className="text-xl md:text-2xl text-gray-600 mb-6">
              طراح گرافیک و برنامه‌نویس فرانت‌اند
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              من با ترکیب دانش گرافیکی و مهارت‌های برنامه‌نویسی، وب‌سایت‌ها و اپلیکیشن‌های مدرن و کاربرپسند می‌سازم. 
              هدف من همکاری با تیم‌های بین‌المللی و ساخت پروژه‌های خلاقانه است.
            </p>
            
            <div className="flex gap-4 justify-center md:justify-start">
              <Link 
                href="/projects" 
                className="bg-[#1E2A38] hover:bg-[#121b25] text-white px-6 py-3 rounded-lg transition shadow-md"
              >
                مشاهده پروژه‌ها
              </Link>
              <Link 
                href="/contact" 
                className="bg-white hover:bg-gray-100 text-[#1E2A38] border border-gray-300 px-6 py-3 rounded-lg transition shadow-sm font-medium"
              >
                تماس با من
              </Link>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white shadow-xl overflow-hidden relative">
               <Image 
                  src="/next-portfolio/profile-v2.jpg" 
                  alt="عکس پروفایل ساناز"
                  width={320}
                  height={320}
                  className="object-cover w-full h-full"
                  priority
               />
            </div>
          </div>
        </div>
      </section>

      {/* بخش خدمات من */}
      <section className="py-20 px-6 bg-gray-50 border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#1E2A38] mb-3">
              خدمات من
            </h2>
            <p className="text-gray-600">
              ترکیبی از هنر گرافیک و کدنویسی برای ساخت تجربه‌های دیجیتال ماندگار
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div 
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col"
                >
                  <div className="w-12 h-12 bg-[#1E2A38]/10 text-[#1E2A38] rounded-lg flex items-center justify-center mb-4">
                    <IconComponent size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* بخش مهارت‌ها */}
      <section className="py-20 px-6 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#1E2A38] mb-10">
            مهارت‌های من
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index} 
                className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col items-center justify-center hover:shadow-md transition"
              >
                <span className="font-bold text-gray-800 text-lg mb-2">{skill.name}</span>
                <span className="text-xs bg-blue-50 text-[#1E2A38] px-3 py-1 rounded-full font-medium">
                  {skill.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* بنر دعوت به همکاری (CTA) */}
      <section className="py-16 px-6 bg-[#1E2A38] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <Sparkles size={32} className="text-blue-300" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            ایده‌ای برای پروژه بعدی دارید؟
          </h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            من آماده همکاری در پروژه‌های طراحی رابط کاربری، توسعه وب‌سایت و طراحی گرافیک هستم. بیایید با هم شروع کنیم!
          </p>
          <Link 
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#1E2A38] hover:bg-gray-100 px-8 py-3 rounded-lg font-bold transition shadow-md"
          >
            <Send size={18} />
            سفارش پروژه / تماس با من
          </Link>
        </div>
      </section>

    </main>
  );
}