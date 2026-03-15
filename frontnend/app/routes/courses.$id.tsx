import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";
import Footer from "../components/Footer";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [center, setCenter] = useState<any>(null);
  const [branches, setBranches] = useState<any[]>([]);
  const [userLikes, setUserLikes] = useState<number[]>([]);
  const [commentText, setCommentText] = useState("");
  const [commentStar, setCommentStar] = useState(5);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("accessToken");
      try {
        const [centerRes, branchesRes, likesRes] = await Promise.all([
          axios.get(`http://localhost:7000/api/educationalCenter/${id}`),
          axios.get(
            `http://localhost:7000/api/branch?educationalCenterId=${id}`,
          ),
          token
            ? axios
                .get("http://localhost:7000/api/like/my-likes", {
                  headers: { Authorization: `Bearer ${token}` },
                })
                .catch(() => ({ data: [] }))
            : Promise.resolve({ data: [] }),
        ]);

        setCenter(centerRes.data.data);
        setBranches(branchesRes.data.data || []);
        if (Array.isArray(likesRes.data)) {
          setUserLikes(likesRes.data.map((l: any) => l.educationalCenterID));
        }
      } catch (error) {
        console.error("Fetch error:", error);
        toast.error("Ma'lumotlarni yuklashda xatolik");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleLike = async () => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      toast.error("Tizimga kiring");
      return;
    }

    const isLiked = userLikes.includes(Number(id));
    if (isLiked) {
      toast.error("Siz allaqachon yoqtirgansiz");
      return;
    }

    try {
      await axios.post(
        "http://localhost:7000/api/like",
        { educationalCenterID: Number(id) },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      setUserLikes([...userLikes, Number(id)]);
      toast.success("Markaz yoqdi! ❤️");
    } catch (error) {
      toast.error("Amal bajarilmadi");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0A0C14]">
        <div className="animate-spin h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!center) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0A0C14] text-white">
        <h1 className="text-4xl font-bold mb-4">Markaz topilmadi</h1>
        <Link to="/courses" className="text-indigo-400 hover:underline">
          Kurslarga qaytish
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0C14] text-white pb-20">
      {/* Hero Section */}
      <div className="relative h-[400px] w-full">
        <img
          src={center.image}
          alt={center.name}
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C14] to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-20">
          <div className="max-w-6xl mx-auto">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-indigo-400 font-bold mb-6 hover:text-white transition-all"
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Kurslarga qaytish
            </Link>
            <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter uppercase">
              {center.name}
            </h1>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-gray-300">
                <svg
                  className="w-5 h-5 text-indigo-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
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
                {center.address}
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <svg
                  className="w-5 h-5 text-indigo-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                {center.phone}
              </div>
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-6 py-2 rounded-full border ${userLikes.includes(center.id) ? "bg-rose-500 border-rose-500 text-white" : "border-white/20 text-white hover:bg-white/5"} transition-all font-bold`}
              >
                <svg
                  className="w-5 h-5"
                  fill={userLikes.includes(center.id) ? "currentColor" : "none"}
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
                {userLikes.includes(center.id) ? "Yoqdi" : "Yoqtirish"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-8 md:px-20 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Branches */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-3xl font-black mb-8 uppercase tracking-tight">
              Mavjud <span className="text-gradient">Filiallar</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {branches.map((branch) => (
                <div
                  key={branch.id}
                  className="glass-panel p-6 border border-white/5 hover:border-indigo-500/30 transition-all"
                >
                  <h3 className="text-xl font-bold mb-2">{branch.name}</h3>
                  <p className="text-sm text-gray-500 mb-6">{branch.address}</p>

                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2">
                        Yo'nalishlar:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {branch.Fields?.map((f: any) => (
                          <span
                            key={f.id}
                            className="px-3 py-1 bg-white/[0.03] border border-white/10 rounded-lg text-xs font-medium"
                          >
                            {f.name}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest mb-2">
                        Fanlar:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {branch.Subjects?.map((s: any) => (
                          <span
                            key={s.id}
                            className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 rounded-lg text-xs font-medium"
                          >
                            {s.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/enroll/${id}/${branch.id}`}
                    className="w-full mt-8 btn-primary py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 tabular-nums"
                  >
                    Davom etish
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
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Comments Section */}
          <section>
            <h2 className="text-3xl font-black mb-8 uppercase tracking-tight">
              O'quvchilar <span className="text-gradient">Fikri</span>
            </h2>
            <div className="space-y-6">
              {center.Comments?.length === 0 ? (
                <p className="text-gray-500 italic">
                  Hali fikrlar mavjud emas.
                </p>
              ) : (
                center.Comments?.map((comment: any) => (
                  <div
                    key={comment.id}
                    className="glass-panel p-6 bg-white/[0.01]"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className={`w-4 h-4 ${i < comment.star ? "text-amber-400 fill-amber-400" : "text-gray-700"}`}
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-300 leading-relaxed italic">
                      "{comment.description}"
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right Column: Sidebar info */}
        <div className="space-y-8">
          <div className="glass-panel p-8 sticky top-8 border-indigo-500/20 bg-indigo-500/[0.02]">
            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-2">
              <span className="p-2 bg-indigo-500/20 rounded-lg">💡</span>
              Nega bu markazni <br />
              tanlashadi?
            </h3>
            <ul className="space-y-4">
              {[
                "Tajribali ustozlar jamoasi",
                "Zamonaviy o'quv jihozlari",
                "Bitiruvdan so'ng ko'mak",
                "Xalqaro tan olingan sertifikat",
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-sm text-gray-400"
                >
                  <svg
                    className="w-5 h-5 text-emerald-500 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-10 p-4 rounded-2xl bg-white/[0.03] border border-white/5">
              <p className="text-xs text-gray-500 mb-1">Mavjud o'rinlar:</p>
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden mb-2">
                <div className="w-[75%] h-full bg-indigo-500"></div>
              </div>
              <p className="text-[10px] text-indigo-400 font-bold">
                75% band qilingan
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
