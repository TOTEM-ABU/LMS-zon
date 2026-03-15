import type { Route } from "./+types/about";
import { Link } from "react-router";
import Footer from "../components/Footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "LMS-Zon | Biz Haqimizda" },
    {
      name: "description",
      content: "LMS-Zon platformasi tarixi va maqsadlari.",
    },
  ];
}

export default function About() {
  return (
    <div className="min-h-screen flex flex-col items-center bg-[#0A0C14] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-indigo-600/10 blur-[120px]"></div>
        <div className="absolute top-[40%] left-[-10%] w-[30%] h-[30%] rounded-full bg-cyan-500/10 blur-[100px]"></div>
      </div>

      {/* Basic Navbar for About Page */}
      <nav className="w-full max-w-7xl px-6 py-6 flex justify-between items-center z-50">
        <Link
          to="/"
          className="text-2xl font-black tracking-tighter text-white flex items-center gap-2"
        >
          <div className="w-10 h-10 bg-[#2C98D4] text-white rounded-t-full rounded-bl-full rounded-br-sm rotate-45 flex items-center justify-center">
            <span className="font-bold text-xl -rotate-45 block">Z</span>
          </div>
          <span>
            LMS-<span className="text-[#2C98D4]">Zon</span>
          </span>
        </Link>
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-gray-300 hover:text-white transition-colors font-medium"
          >
            Bosh Sahifa
          </Link>
          <Link
            to="/courses"
            className="text-gray-300 hover:text-white transition-colors font-medium"
          >
            Kurslar
          </Link>
          <Link
            to="/login"
            className="btn-primary py-2 px-6 rounded-full text-sm"
          >
            Tizimga kirish
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl px-6 py-16 z-10 flex flex-col text-center">
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full uppercase">
            Bizning Hikoyamiz
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
            Ta'limni <span className="text-gradient">Yangi Bosqichga</span> Olib
            Chiqamiz
          </h1>
          <p className="text-xl text-gray-400 leading-relaxed mb-16 max-w-3xl mx-auto">
            LMS-Zon loyihasi — yurtimizdagi barcha nufuzli o'quv markazlarini
            yagona, zamonaviy platformaga birlashtirish maqsadida yaratilgan
            inklyuziv ta'lim tizimidir.
          </p>
        </div>

        {/* Vision & Mission Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24 text-left">
          <div className="glass-panel p-10 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-all duration-500 group">
            <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform">
              🎯
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Bizning Maqsadimiz
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Bizning asosiy maqsadimiz – har bir yoshga sifatli va zamonaviy
              ta'limni ochiq qilish. Biz o'quv markazlarni va o'quvchilarni oson
              va qulay muhitda uchrashtirib, ilm olishni qiziqarli jarayonga
              aylantiramiz.
            </p>
          </div>

          <div className="glass-panel p-10 rounded-[2.5rem] bg-indigo-600/[0.02] border border-white/5 hover:border-cyan-500/30 transition-all duration-500 group">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform">
              👁️
            </div>
            <h3 className="text-3xl font-bold text-white mb-4">
              Bizning Qarashimiz
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Kelajakda O'zbekistonda hech bir iqtidor e'tiborsiz qolmasligi va
              mukammal professional bo'lib yetishishi uchun IT va fundamental
              fanlar sohasida ilg'or bozor ishtirokchisiga aylanish.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Raqamlar so'zlaganda
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { num: "50+", label: "Hamkor Markazlar" },
              { num: "10k+", label: "Faol O'quvchilar" },
              { num: "200+", label: "Professional Kurslar" },
              { num: "15+", label: "Tajribali Mentorlar" },
            ].map((stat, i) => (
              <div
                key={i}
                className="glass-panel p-8 rounded-[2rem] text-center bg-white/[0.01] border border-white/5"
              >
                <p className="text-4xl md:text-5xl font-black text-indigo-400 mb-2">
                  {stat.num}
                </p>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="glass-panel p-16 rounded-[3rem] text-center bg-gradient-to-br from-indigo-900/40 to-purple-900/20 border border-indigo-500/20 mb-16 relative overflow-hidden">
          <div className="absolute top-[-50%] left-[-10%] w-[50%] h-[150%] bg-white/5 rotate-12 blur-3xl"></div>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 relative z-10">
            Bizning Jamoadan Biri Bo'ling!
          </h2>
          <p className="text-xl text-indigo-200/80 mb-10 max-w-2xl mx-auto relative z-10">
            Intiluvchan yoshlar qatoriga qo'shiling va kelajakdagi orzularingiz
            tomon ilk qadamni qo'ying.
          </p>
          <Link
            to="/register"
            className="relative z-10 btn-primary py-4 px-10 rounded-2xl text-lg font-bold shadow-lg shadow-indigo-500/30"
          >
            Hozirroq Ro'yxatdan O'tish
          </Link>
        </div>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
