import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* بخش کپی‌رایت */}
        <div className="text-gray-600 text-sm text-center md:text-right">
          <p>ساخته شده با ❤️ توسط ساناز</p>
          <p className="mt-1 text-xs text-gray-400">© ۲۰۲۶ - تمامی حقوق محفوظ است.</p>
        </div>

        {/* بخش لینک‌ها */}
        <div className="flex gap-6">
          <a 
            href="https://github.com/sanaz-graphic" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-gray-600 hover:text-[#1E2A38] transition"
          >
            گیت‌هاب
          </a>
          <a 
            href="mailto:atalebi894@gmail.com" 
            className="text-sm text-gray-600 hover:text-[#1E2A38] transition"
          >
            ایمیل
          </a>
        </div>

      </div>
    </footer>
  );
}