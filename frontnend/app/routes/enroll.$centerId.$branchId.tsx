import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";
import Footer from "../components/Footer";

export function meta() {
  return [
    { title: "LMS-Zon | Kursga Yozilish" },
    {
      name: "description",
      content: "Tanlangan o'quv markaziga yozilish jarayoni.",
    },
  ];
}

export default function Enroll() {
  const { centerId, branchId } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const [center, setCenter] = useState<any>(null);
  const [branch, setBranch] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        toast.error("Iltimos, avval tizimga kiring");
        navigate("/login");
        return;
      }

      try {
        const [centerRes, branchesRes] = await Promise.all([
          axios.get(`http://localhost:7000/api/educationalCenter/${centerId}`),
          axios.get(
            `http://localhost:7000/api/branch?educationalCenterId=${centerId}`,
          ),
        ]);

        const centerData = centerRes.data.data;
        const branchesData = branchesRes.data.data || [];
        const branchData = branchesData.find(
          (b: any) => b.id === Number(branchId),
        );

        if (!centerData || !branchData) {
          toast.error("Ma'lumot topilmadi");
          navigate("/courses");
          return;
        }

        setCenter(centerData);
        setBranch(branchData);
      } catch (error) {
        toast.error("Yuklashda xatolik yuz berdi");
        navigate("/courses");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [centerId, branchId, navigate]);

  const handleEnroll = async () => {
    if (!agreed) {
      toast.error("Iltimos, qoidalar bilan tanishib chipping!");
      return;
    }

    const token = localStorage.getItem("accessToken");
    try {
      setIsEnrolling(true);
      await axios.post(
        "http://localhost:7000/api/reception",
        {
          educationalCenterID: Number(centerId),
          branchID: Number(branchId),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setIsSuccess(true);
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Yozilishda xatolik yuz berdi",
      );
    } finally {
      setIsEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0C14]">
        <div className="animate-spin h-10 w-10 border-4 border-[#2C98D4] border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#0A0C14] flex flex-col pt-20">
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="glass-panel p-12 rounded-[3.5rem] max-w-2xl w-full text-center relative overflow-hidden animate-in fade-in zoom-in duration-500">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/20 blur-[120px] -z-10 rounded-full"></div>

            <div className="w-28 h-28 bg-emerald-500/10 rounded-[2rem] flex items-center justify-center text-6xl mx-auto mb-8 animate-bounce">
              🎉
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
              Tabriklaymiz!
            </h1>

            <p className="text-xl text-gray-400 mb-4">
              Siz muvaffaqiyatli ravishda{" "}
              <span className="font-bold text-white">{center?.name}</span>{" "}
              markazining{" "}
              <span className="font-bold text-emerald-400">{branch?.name}</span>{" "}
              filialiga yozildingiz.
            </p>
            <p className="text-gray-500 mb-12 max-w-lg mx-auto leading-relaxed">
              Markaz mas'ullari tez orada siz bilan aloqaga chiqishadi va dars
              jadvallari haqida batafsil ma'lumot berishadi. Platformadagi
              ma'lumotlarni "Mening Kurslarim" bo'limida kuzatib borishingiz
              mumkin.
            </p>

            <Link
              to="/my-courses"
              className="inline-flex items-center justify-center gap-3 w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-bold text-lg transition-all shadow-lg shadow-emerald-600/30"
            >
              Darslarni Boshlash
              <svg
                className="w-6 h-6"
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
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0C14] flex flex-col pt-20">
      <div className="flex-1 max-w-3xl w-full mx-auto p-4 z-10 animate-in fade-in duration-500 mb-20">
        <Link
          to={`/courses/${centerId}`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-6 font-medium"
        >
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
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Markazga qaytish
        </Link>

        <div className="glass-panel p-8 md:p-12 rounded-[3.5rem] border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2C98D4]/10 blur-[100px] -z-10 rounded-full"></div>

          <div className="flex flex-col md:flex-row gap-8 items-start mb-10 pb-10 border-b border-white/5">
            <div className="w-24 h-24 rounded-[2rem] bg-white/5 flex items-center justify-center flex-shrink-0 overflow-hidden border border-white/10">
              <img
                src={center?.image}
                alt="Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="inline-block px-3 py-1 bg-[#2C98D4]/10 border border-[#2C98D4]/20 rounded-md text-[#2C98D4] text-xs font-bold uppercase tracking-widest mb-3">
                Yozilish jarayoni
              </div>
              <h1 className="text-3xl font-black text-white mb-2">
                {center?.name}
              </h1>
              <p className="text-gray-400 font-medium">
                {branch?.name} filiali
              </p>
            </div>
          </div>

          <div className="space-y-8 mb-10">
            <h3 className="text-xl font-bold text-white uppercase tracking-tight">
              O'quv dasturi ma'lumotlari
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
                <p className="text-sm text-gray-500 font-medium mb-1">Manzil</p>
                <p className="text-white font-medium">{branch?.address}</p>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl">
                <p className="text-sm text-gray-500 font-medium mb-1">
                  Aloqa uchun
                </p>
                <p className="text-white font-medium">
                  {branch?.phone || center?.phone}
                </p>
              </div>

              {branch?.Subjects && branch.Subjects.length > 0 && (
                <div className="bg-white/[0.02] border border-white/5 p-5 rounded-2xl md:col-span-2">
                  <p className="text-sm text-gray-500 font-medium mb-3">
                    Tanlangan Fanlar
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {branch.Subjects.map((s: any) => (
                      <span
                        key={s.id}
                        className="px-3 py-1.5 bg-[#2C98D4]/10 text-[#2C98D4] rounded-lg text-sm font-bold"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-rose-500/5 border border-rose-500/10 rounded-[2rem]">
              <h4 className="font-bold text-rose-500 mb-2 flex items-center gap-2">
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
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Muhim Eslatma
              </h4>
              <p className="text-rose-400/80 text-sm leading-relaxed mb-4">
                Sizning ma'lumotlaringiz ushbu o'quv markaziga yuboriladi.
                To'lov va dars jadvallari haqida markaz vakillari siz bilan
                bog'lanishadi. Dars qoldirish va vaqtida kelish sizning
                mas'uliyatingizda.
              </p>

              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5 mt-1 relative flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={() => setAgreed(!agreed)}
                    className="w-5 h-5 appearance-none rounded-md border-2 border-rose-500/50 checked:bg-rose-500 checked:border-rose-500 outline-none transition-all cursor-pointer peer"
                  />
                  <svg
                    className="w-3 h-3 text-white absolute opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <span className="text-sm text-gray-400 font-medium group-hover:text-gray-300 transition-colors">
                  Men barcha shartlar va qoidalarni o'qib chiqdim va rozi
                  bo'laman.
                </span>
              </label>
            </div>
          </div>

          <button
            onClick={handleEnroll}
            disabled={isEnrolling || !agreed}
            className={`w-full py-5 flex justify-center items-center gap-3 rounded-2xl text-lg font-bold transition-all shadow-lg ${agreed ? "bg-[#2C98D4] hover:bg-sky-500 text-white shadow-sky-500/20" : "bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed"}`}
          >
            {isEnrolling ? (
              <div className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full"></div>
            ) : (
              <>
                Ro'yxatdan O'tishni Tasdiqlash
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
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
