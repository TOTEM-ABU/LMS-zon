import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-[#0A0C14] pt-16 pb-8 mt-auto z-10 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand & Intro */}
          <div className="md:col-span-1">
            <Link
              to="/"
              className="text-2xl font-black tracking-tighter text-white mb-4 flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-[#2C98D4] text-white rounded-t-full rounded-bl-full rounded-br-sm rotate-45 flex items-center justify-center">
                <span className="font-bold text-lg -rotate-45 block">Z</span>
              </div>
              <span>
                LMS-<span className="text-[#2C98D4]">Zon</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              O'zbekistondagi eng zamonaviy o'quv markazlarini bir joyda
              jamlagan premium ta'lim platformasi. Kelajagingizni biz bilan
              quring!
            </p>
            {/* Social Icons Placeholder */}
            <div className="flex gap-4">
              {["Facebook", "Instagram", "Telegram", "YouTube"].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-gray-400 hover:text-indigo-400 transition-colors border border-white/5"
                  >
                    <span className="text-xs">{social.charAt(0)}</span>
                  </a>
                ),
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">
              Platforma
            </h4>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/courses"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Barcha Kurslar
                </Link>
              </li>
              <li>
                <Link
                  to="/resources"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Manbaalar
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Biz Haqimizda
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Ro'yxatdan O'tish
                </Link>
              </li>
            </ul>
          </div>

          {/* Centers */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">
              Yo'nalishlar
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Dasturlash
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Chet tillari
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Matematika & Fizika
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  Dizayn va Grafika
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">
              Bog'lanish
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg
                  className="w-5 h-5 text-indigo-400 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span className="text-gray-400 text-sm leading-relaxed">
                  Toshkent shahar, Yunusobod tumani, 19-kvartal
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-indigo-400 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:info@lms-zon.uz"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  info@lms-zon.uz
                </a>
              </li>
              <li className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-indigo-400 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href="tel:+998901234567"
                  className="text-gray-400 hover:text-indigo-400 text-sm transition-colors"
                >
                  +998 90 123 45 67
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} LMS-Zon Platformasi. Barcha
            huquqlar himoyalangan.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-gray-500 hover:text-white text-sm transition-colors"
            >
              Maxfiylik siyosati
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-white text-sm transition-colors"
            >
              Foydalanish shartlari
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
