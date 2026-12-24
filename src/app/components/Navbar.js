import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-4 md:px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
        <Link 
          href="/" 
          className="text-xl font-bold text-[#1E2A38] hover:text-blue-600 transition-colors duration-200"
        >
          ساناز
        </Link>
        
        <ul className="flex flex-wrap justify-center gap-2 md:gap-4 list-none text-sm md:text-base">
          <li>
            <Link 
              href="/" 
              className="text-gray-700 hover:text-white hover:bg-[#1E2A38] px-3 py-1.5 rounded-lg transition-all duration-200 font-medium"
            >
              خانه
            </Link>
          </li>
          <li>
            <Link 
              href="/about" 
              className="text-gray-700 hover:text-white hover:bg-[#1E2A38] px-3 py-1.5 rounded-lg transition-all duration-200 font-medium"
            >
              درباره من
            </Link>
          </li>
          <li>
            <Link 
              href="/projects" 
              className="text-gray-700 hover:text-white hover:bg-[#1E2A38] px-3 py-1.5 rounded-lg transition-all duration-200 font-medium"
            >
              پروژه‌ها
            </Link>
          </li>
          <li>
            <Link 
              href="/contact" 
              className="text-gray-700 hover:text-white hover:bg-[#1E2A38] px-3 py-1.5 rounded-lg transition-all duration-200 font-medium"
            >
              تماس
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}