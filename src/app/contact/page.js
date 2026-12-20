  "use client";

import { useState } from 'react';
import { Mail, Send, Loader2, CheckCircle2, AlertCircle, User, MessageSquare, Phone } from 'lucide-react';

export default function Contact() {
  // وضعیت فرم: idle (آماده), submitting (در حال ارسال), success (موفق), error (خطا)
  const [status, setStatus] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    const form = e.target;
    const data = new FormData(form);

    try {
 
      const response = await fetch("https://formspree.io/f/moeeogvg", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-xl mx-auto">
        
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-[#1E2A38] mb-4">تماس با من</h1>
          <p className="text-gray-600">
            خوشحال می‌شوم با من در ارتباط باشی. برای همکاری یا سفارش پروژه، فرم زیر را پر کن:
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* فیلد نام */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="name">
                نام شما
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="block w-full pr-10 pl-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E2A38] focus:border-transparent transition-all outline-none text-gray-800"
                  placeholder="مثلا: علی رضایی"
                />
              </div>
            </div>

            {/* فیلد ایمیل */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="email">
                ایمیل شما
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="block w-full pr-10 pl-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E2A38] focus:border-transparent transition-all outline-none text-gray-800"
                  placeholder="name@example.com"
                  dir="ltr"
                />
              </div>
            </div>

            {/* فیلد پیام */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2" htmlFor="message">
                پیام شما
              </label>
              <div className="relative">
                <div className="absolute top-3 right-0 pr-3 flex items-start pointer-events-none">
                  <MessageSquare className="h-5 w-5 text-gray-400" />
                </div>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows="5"
                  className="block w-full pr-10 pl-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#1E2A38] focus:border-transparent transition-all outline-none text-gray-800 resize-none"
                  placeholder="پیام خود را اینجا بنویسید..."
                ></textarea>
              </div>
            </div>

            {/* پیام‌های وضعیت */}
            {status === 'success' && (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-4 rounded-xl border border-green-200">
                <CheckCircle2 className="h-5 w-5" />
                <p className="text-sm font-medium">پیام شما با موفقیت ارسال شد! به زودی پاسخ می‌دهم.</p>
              </div>
            )}

            {status === 'error' && (
              <div className="flex items-center gap-2 text-red-600 bg-red-50 p-4 rounded-xl border border-red-200">
                <AlertCircle className="h-5 w-5" />
                <p className="text-sm font-medium">مشکلی در ارسال پیام پیش آمد. لطفا دوباره تلاش کنید.</p>
              </div>
            )}

            {/* دکمه ارسال */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full flex justify-center items-center gap-2 bg-[#1E2A38] hover:bg-[#121b25] disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-xl transition-all shadow-md"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  در حال ارسال...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  ارسال پیام
                </>
              )}
            </button>
          </form>
        </div>


<div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
  
  {/* کارت ایمیل */}
  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
    <div className="bg-blue-50 p-3 rounded-lg text-[#1E2A38]">
      <Mail className="h-6 w-6" />
    </div>
    <div>
      <p className="text-sm text-gray-500">ایمیل</p>
      <p className="font-semibold text-gray-800 text-sm" dir="ltr">sanaz.1365215@gmail.com</p>
    </div>
  </div>

  {/* کارت واتساپ */}
  <a 
    href="https://wa.me/98911799747" 
    target="_blank" 
    rel="noopener noreferrer"
    className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md hover:border-green-200 transition"
  >
    <div className="bg-green-50 p-3 rounded-lg text-green-600">
      <Phone className="h-6 w-6" />
    </div>
    <div>
      <p className="text-sm text-gray-500">واتساپ (ارتباط سریع)</p>
      <p className="font-semibold text-gray-800 text-sm" dir="ltr">+98 911 799 7747</p>
    </div>
  </a>

</div>

      </div>
    </main>
  );
}