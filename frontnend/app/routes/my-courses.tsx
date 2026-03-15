import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";

export function meta() {
  return [
    { title: "LMS-Zon | Mening Kurslarim" },
    {
      name: "description",
      content: "Siz a'zo bo'lgan barcha ta'lim kurslari.",
    },
  ];
}

export default function MyCourses() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    const fetchMyCourses = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get(
          "http://localhost:7000/api/reception/my-courses",
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        setCourses(res.data.data || []);
      } catch (error) {
        console.error("My courses fetch error:", error);
        toast.error("Kurslarni yuklashda xatolik");
      } finally {
        setLoading(false);
      }
    };

    fetchMyCourses();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0C14]">
        <div className="animate-spin h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 relative overflow-hidden bg-[#0A0C14]">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[150px]"></div>
        <div className="absolute bottom-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-fuchsia-600/10 blur-[150px]"></div>
      </div>

      <div className="max-w-6xl mx-auto z-10">
        <div className="mb-12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="p-2 glass-panel rounded-xl hover:bg-white/5 transition-colors"
            >
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </Link>
            <h1 className="text-4xl font-black text-white tracking-tight">
              Mening <span className="text-gradient">Kurslarim</span>
            </h1>
          </div>
          <Link
            to="/courses"
            className="btn-primary py-2 px-6 rounded-xl text-sm font-bold"
          >
            Yangi kurslar qo'shish
          </Link>
        </div>

        {courses.length === 0 ? (
          <div className="glass-panel p-20 rounded-[3rem] text-center max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-white/[0.03] border border-white/10 rounded-3xl flex items-center justify-center text-5xl mx-auto mb-8">
              📚
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Siz hali birorta kursga yozilmagansiz
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              O'zingizga ma'qul bo'lgan kursni tanlang va bilim olishni hoziroq
              boshlang!
            </p>
            <Link
              to="/courses"
              className="btn-primary py-3 px-10 rounded-2xl font-bold"
            >
              Kurslarni ko'rish
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((enrollment: any) => (
              <div
                key={enrollment.id}
                className="glass-panel overflow-hidden rounded-[2rem] hover:border-white/20 transition-all group bg-white/[0.02]"
              >
                <div className="aspect-video bg-indigo-600/20 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-4xl">
                    🎓
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-full border border-emerald-500/30 uppercase tracking-widest">
                      Faol
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-xs text-indigo-400 font-bold uppercase tracking-widest mb-2">
                    {enrollment.EducationalCenter?.name || "O'quv markazi"}
                  </p>
                  <h3 className="text-xl font-black text-white mb-4 group-hover:text-indigo-400 transition-colors">
                    {enrollment.Branch?.name || "Filial nomi"}
                  </h3>
                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Boshlangan sana:</span>
                      <span className="text-gray-300 font-medium">
                        {new Date(enrollment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <Link
                      to={`/courses/${enrollment.courseID}`}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-white/[0.05] border border-white/10 rounded-xl text-white font-bold hover:bg-indigo-600 transition-all text-sm"
                    >
                      Darslarni boshlash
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
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
