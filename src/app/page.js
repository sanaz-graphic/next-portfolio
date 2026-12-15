 import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  // لیست مهارت‌های تو با درصد یا سطح تسلط
  const skills = [
    { name: 'HTML', level: 'پیشرفته' },
    { name: 'CSS', level: 'پیشرفته' },
    { name: 'JavaScript', level: 'متوسط' },
    { name: 'React', level: 'متوسط' },
    { name: 'Tailwind', level: 'متوسط' },
    { name: 'Photoshop', level: 'پیشرفته' },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* بخش اول: معرفی و عکس */}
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
                   src="/next-portfolio/profile.jpg"
                  alt="عکس پروفایل ساناز"
                  fill
                  className="object-cover"
                  priority
               />
            </div>
          </div>
        </div>
      </section>

      {/* بخش دوم: مهارت‌ها */}
      <section className="py-20 px-6 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#1E2A38] mb-10">
            مهارت‌های من
          </h2>
          
          {/* گرید مهارت‌ها */}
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

    </main>
  );
}n