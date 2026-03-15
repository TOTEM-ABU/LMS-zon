import type { Route } from "./+types/home";
import { Link, useNavigate } from "react-router";
import { useState, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import Footer from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "LMS-Zon | Premium Ta'lim Platformasi" },
    {
      name: "description",
      content: "Mintaqadagi eng zamonaviy o'quv markazlari platformasi.",
    },
  ];
}

export default function Home() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    setIsLoggedIn(!!token);

    if (token) {
      axios
        .get("http://localhost:7000/api/user/me", {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          setUser(res.data.data);
        })
        .catch((err) => {
          console.error("User fetch error:", err);
          if (err.response?.status === 401 || err.response?.status === 403) {
            handleLogout();
          }
        });
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setIsLoggedIn(false);
    setUser(null);
    setShowDropdown(false);
    toast.success("Tizimdan chiqdingiz");
    navigate("/");
  };

  const isAdmin =
    user?.role === "Admin" ||
    user?.role === "Ceo" ||
    user?.role === "SuperAdmin";

  return (
    <div className="min-h-screen flex flex-col items-center relative overflow-hidden bg-[#0A0C14]">
      {/* Navbar */}
      <nav className="w-full max-w-7xl px-6 py-6 flex justify-between items-center z-50">
        <Link
          to="/"
          className="text-2xl font-black tracking-tighter text-white flex items-center gap-2"
        >
          {/* Simple map pin Z icon for logo */}
          <div className="w-10 h-10 bg-[#2C98D4] text-white rounded-t-full rounded-bl-full rounded-br-sm rotate-45 flex items-center justify-center">
            <span className="font-bold text-xl -rotate-45 block">Z</span>
          </div>
          <span>
            LMS-<span className="text-[#2C98D4]">Zon</span>
          </span>
        </Link>
        <div className="flex items-center gap-6">
          {isLoggedIn ? (
            <div className="flex items-center gap-6">
              {isAdmin && (
                <Link
                  to="/admin-dashboard"
                  className="text-indigo-400 hover:text-indigo-300 transition-colors font-semibold text-sm hidden md:block"
                >
                  Dashboard
                </Link>
              )}
              <Link
                to="/resources"
                className="text-gray-300 hover:text-indigo-400 transition-colors font-semibold text-sm hidden md:block"
              >
                Manbaalar
              </Link>
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="w-10 h-10 rounded-full border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-all focus:outline-none"
                >
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                      {user?.fullName?.charAt(0) || "U"}
                    </div>
                  )}
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-3 w-56 glass-panel rounded-2xl border border-white/10 shadow-2xl py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                    <div className="px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                      <p className="text-sm font-bold text-white truncate">
                        {user?.fullName}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user?.email}
                      </p>
                    </div>
                    <div className="py-1">
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        Mening profilim
                      </Link>
                      <Link
                        to="/my-courses"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.246.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                          />
                        </svg>
                        Mening kurslarim
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                          />
                        </svg>
                        Chiqish
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-300 hover:text-white transition-colors font-medium"
              >
                Kirish
              </Link>
              <Link
                to="/register"
                className="btn-primary py-2 px-6 rounded-full text-sm"
              >
                Ro'yxatdan o'tish
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[150px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[150px]"></div>
        <div className="absolute top-[30%] left-[40%] w-[20%] h-[20%] rounded-full bg-cyan-400/5 blur-[100px]"></div>
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 text-center z-10 max-w-6xl">
        <div className="animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 mb-8 text-xs font-bold tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full uppercase">
            Innovatsion ta'lim davri boshlandi
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tight leading-[0.9] text-white">
            Kelajakni <br /> <span className="text-gradient">Biz bilan</span>{" "}
            Quring
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed font-light">
            LMS-Zon — bu shunchaki platforma emas, bu sizning muvaffaqiyatli
            karyerangiz sari qo'yilgan ilk va eng mustahkam qadamingizdir.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12">
            <Link
              to={isLoggedIn ? "/courses" : "/register"}
              className="btn-primary py-4 px-10 rounded-2xl text-lg font-bold shadow-[0_0_40px_-10px_rgba(99,102,241,0.5)] flex items-center gap-3 group"
            >
              {isLoggedIn ? "Kurslarni ko'rish" : "Hoziroq boshlang"}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </Link>
            {!isLoggedIn && (
              <Link
                to="/about"
                className="glass-panel py-4 px-10 rounded-2xl text-lg font-bold border border-white/10 hover:bg-white/5 transition-all text-white"
              >
                Platforma haqida
              </Link>
            )}
          </div>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {[
            {
              icon: "⚡",
              title: "Tezkor Qabul",
              desc: "Hech qanday qog'ozbozliksiz, 5 daqiqa ichida o'zingizga ma'qul kursga ro'yxatdan o'ting.",
            },
            {
              icon: "🎯",
              title: "Sifatli Ta'lim",
              desc: "Faqat amaliyotga yo'naltirilgan darslar va xalqaro tajribaga ega ustozlar.",
            },
            {
              icon: "📈",
              title: "Karyera O'sishi",
              desc: "Bitiruvchilarimizning 85% dan ortig'i o'z sohasida yuqori daromadli ish topishadi.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="glass-panel p-10 rounded-[2.5rem] text-left hover:border-white/20 transition-all duration-500 group bg-white/[0.02]"
            >
              <div className="w-16 h-16 bg-white/[0.03] border border-white/10 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform duration-500">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                {item.title}
              </h3>
              <p className="text-gray-500 text-lg leading-relaxed group-hover:text-gray-400 transition-colors">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Resources Preview Section */}
        <div className="mt-32 w-full text-left">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
                O'quv <span className="text-gradient">Materiallari</span>
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed">
                Platformamiz orqali nafaqat darslarda qatnashishingiz, balki eng
                sara o'quv qo'llanmalari, video darsliklar va test
                materiallaridan bepul foydalanishingiz mumkin.
              </p>
            </div>
            <Link
              to="/resources"
              className="group flex items-center gap-3 text-indigo-400 font-bold hover:text-white transition-all"
            >
              Barcha materiallar
              <div className="p-3 rounded-xl glass-panel group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Video Darslar",
                desc: "Sohada tajribali ustozlardan mahorat darslari",
                icon: "🎬",
              },
              {
                title: "Kitoblar",
                desc: "E-kutubxonamizdan eng sara adabiyotlar",
                icon: "📚",
              },
              {
                title: "Testlar",
                desc: "Bilimingizni sinash uchun maxsus savollar",
                icon: "📝",
              },
              {
                title: "Qo'llanmalar",
                desc: "Tezkor o'rganish uchun qisqa konspektlar",
                icon: "💡",
              },
            ].map((res, i) => (
              <div
                key={i}
                className="glass-panel p-8 rounded-[2rem] border border-white/5 hover:border-indigo-500/30 transition-all bg-white/[0.01] group"
              >
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">
                  {res.icon}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">
                  {res.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {res.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
