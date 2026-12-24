import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, FolderGit2, Palette } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'لیست کارها (Todo App)',
      description: 'یک اپلیکیشن مدیریت کارها با قابلیت ذخیره‌سازی خودکار در مرورگر.',
      tech: ['React', 'Tailwind', 'localStorage'],
      link: 'https://sanaz-graphic.github.io/react-app/#/todo',
      isExternal: true,
      image: '/next-portfolio/projects/todo.jpg',
    },
    {
      title: 'اپلیکیشن آب‌وهوا (Weather App)',
      description: 'جستجوی آب‌وهوای هر شهر جهان با استفاده از API رایگان Open-Meteo.',
      tech: ['React', 'API', 'async/await'],
      link: 'https://sanaz-graphic.github.io/react-app/#/weather',
      isExternal: true,
      image: '/next-portfolio/projects/weather.jpg',
    },
    {
      title: 'وب‌سایت پورتفولیو (Next.js)',
      description: 'همین سایت فعلی که با Next.js و App Router ساخته شده است.',
      tech: ['Next.js', 'Tailwind', 'React'],
      link: '/contact',
      isExternal: false,
      image: null,
    },
    {
      title: 'طراحی گرافیک و رابط کاربری (UI/UX)',
      description: 'طراحی هویت بصری، پوستر، بنر و رابط کاربری مدرن با تمرکز بر اصول گرافیک و تجربه کاربری.',
      tech: ['Photoshop', 'UI/UX', 'Visual Identity'],
      link: '/contact',
      isExternal: false,
      image: null,
    }
  ];

  return (
    <main className="min-h-[80vh] bg-gray-50 p-10">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-[#1E2A38] mb-8 text-center">
          پروژه‌های من
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col border border-gray-100 overflow-hidden"
            >
              {/* بخش تصویر بالای کارت */}
              {project.image && (
                <div className="relative w-full h-48 bg-gray-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              {/* بدنه کارت */}
              <div className="p-6 flex flex-col flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                  {project.isExternal ? (
                    <FolderGit2 size={20} className="text-[#1E2A38]" />
                  ) : (
                    <Palette size={20} className="text-[#1E2A38]" />
                  )}
                  {project.title}
                </h2>
                
                <p className="text-gray-600 text-sm mb-4 flex-1 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs bg-blue-50 text-[#1E2A38] px-3 py-1 rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                {project.isExternal ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 text-center bg-[#1E2A38] hover:bg-[#121b25] text-white px-4 py-2.5 rounded-lg transition font-medium"
                  >
                    مشاهده دمو
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <Link
                    href={project.link}
                    className="flex items-center justify-center gap-2 text-center bg-white hover:bg-gray-100 text-[#1E2A38] border border-[#1E2A38] px-4 py-2.5 rounded-lg transition font-medium"
                  >
                    تماس با من برای این پروژه
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}