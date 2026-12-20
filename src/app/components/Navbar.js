import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md py-4 px-4 md:px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
        <Link href="/" className="text-xl font-bold text-[#1E2A38]">
          ساناز
        </Link>
        
        <ul className="flex flex-wrap justify-center gap-4 md:gap-6 list-none text-sm md:text-base">
          <li>
            <Link href="/" className="text-gray-700 hover:text-[#1E2A38] transition">
              خانه
            </Link>
          </li>
          <li>
            <Link href="/about" className="text-gray-700 hover:text-[#1E2A38] transition">
              درباره من
            </Link>
          </li>
          <li>
            <Link href="/projects" className="text-gray-700 hover:text-[#1E2A38] transition">
              پروژه‌ها
            </Link>
          </li>
          <li>
            <Link href="/contact" className="text-gray-700 hover:text-[#1E2A38] transition">
              تماس
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}