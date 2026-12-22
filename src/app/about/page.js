export const metadata = {
  title: 'درباره من',
  description: 'آشنایی با ساناز؛ فارغ‌التحصیل گرافیک و برنامه‌نویس فرانت‌اند مسلط به React، Next.js و Tailwind CSS.',
};
import Link from 'next/link';
import { Palette, Code2, Target, CheckCircle2 } from 'lucide-react';

export default function About() {
  const strengths = [
    {
      icon: Palette,
      title: 'تفکر بصری و گرافیکی',
      desc: 'فارغ‌التحصیل گرافیک با تسلط بر فتوشاپ و اصول طراحی، رنگ‌شناسی و تجربه کاربری.',
    },
    {
      icon: Code2,
      title: 'پیاده‌سازی فنی وب',
      desc: 'تبدیل طرح‌های بصری به کدهای تمیز، واکنش‌گرا و سریع با React، Next.js و Tailwind CSS.',
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* عنوان و معرفی */}
        <div className="text-center mb-14">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1E2A38] mb-4">
            درباره من
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed text-lg">
            من ساناز هستم؛ طراح گرافیک و برنامه‌نویس فرانت‌اند. مسیر حرفه‌ای من از دنیای هنر و طراحی شروع شد و امروز با ترکیب دانش بصری و مهارت‌های کدنویسی، وب‌سایت‌های مدرن و کاربرپسند می‌سازم.
          </p>
        </div>

        {/* کارت‌های تخصص ترکیبی */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {strengths.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
              >
                <div className="w-12 h-12 bg-[#1E2A38]/10 text-[#1E2A38] rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  {item.title}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* بخش مسیر و اهداف */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-10">
          <h2 className="text-2xl font-bold text-[#1E2A38] mb-6 flex items-center gap-2">
            <Target className="text-[#1E2A38]" size={24} />
            مسیر و اهداف من
          </h2>
          
          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-[#1E2A38] mt-1 shrink-0" size={20} />
              <span>
                <strong>پیشینه تحصیلی:</strong> فارغ‌التحصیل رشته گرافیک با عشق به طراحی بصری و خلاقیت.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-[#1E2A38] mt-1 shrink-0" size={20} />
              <span>
                <strong>توسعه مهارت‌های وب:</strong> یادگیری مستمر و پروژه‌محور React، Next.js و Tailwind CSS برای ساخت رابط‌های کاربری مدرن.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle2 className="text-[#1E2A38] mt-1 shrink-0" size={20} />
              <span>
                <strong>هدف شغلی:</strong> همکاری دورکاری با کارفرمایان داخلی و بین‌المللی در پروژه‌های طراحی رابط کاربری و فرانت‌اند.
              </span>
            </li>
          </ul>
        </div>

        {/* دکمه تماس */}
        <div className="text-center">
          <Link 
            href="/contact"
            className="inline-block bg-[#1E2A38] hover:bg-[#121b25] text-white px-8 py-3 rounded-lg transition shadow-md font-medium"
          >
            می‌خواهید با من همکاری کنید؟ تماس بگیرید
          </Link>
        </div>

      </div>
    </main>
  );
}