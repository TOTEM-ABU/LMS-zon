import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";
import Footer from "../components/Footer";

export function meta() {
  return [
    { title: "LMS-Zon | Kurslar va Markazlar" },
    {
      name: "description",
      content: "Eng yaxshi o'quv markazlari va kurslarni toping.",
    },
  ];
}

interface Subject {
  id: number;
  name: string;
  image: string;
}

interface Field {
  id: number;
  name: string;
  image: string;
}

interface Branch {
  id: number;
  name: string;
  address: string;
  phone: string;
  educationCenterID: number;
  Subjects?: Subject[];
  Fields?: Field[];
}

interface Center {
  id: number;
  name: string;
  image: string;
  address: string;
  phone: string;
  regionID: number;
  Comments?: any[];
  Likes?: any[];
}

export default function Courses() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [centers, setCenters] = useState<Center[]>([]);
  const [selectedCenter, setSelectedCenter] = useState<Center | null>(null);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const [loadingBranches, setLoadingBranches] = useState(false);
  const [userLikes, setUserLikes] = useState<number[]>([]);
  const [commentText, setCommentText] = useState("");
  const [commentStar, setCommentStar] = useState(5);
  const [submittingComment, setSubmittingComment] = useState(false);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [enrollingBranch, setEnrollingBranch] = useState<Branch | null>(null);
  const [isEnrolling, setIsEnrolling] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("accessToken");
      try {
        const [centersRes, likesRes] = await Promise.all([
          axios.get("http://localhost:7000/api/educationalCenter"),
          token
            ? axios
                .get("http://localhost:7000/api/like/my-likes", {
                  headers: { Authorization: `Bearer ${token}` },
                })
                .catch(() => ({ data: [] }))
            : Promise.resolve({ data: [] }),
        ]);

        setCenters(centersRes.data.data || []);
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
  }, []);

  const handleCenterClick = async (center: Center) => {
    // Fetch full center details including comments
    try {
      const res = await axios.get(
        `http://localhost:7000/api/educationalCenter/${center.id}`,
      );
      setSelectedCenter(res.data.data);
    } catch (error) {
      setSelectedCenter(center);
    }

    setLoadingBranches(true);
    setSelectedBranch(null);
    try {
      // Changed to use the query parameter that the backend supports
      const res = await axios.get(
        `http://localhost:7000/api/branch?educationalCenterId=${center.id}`,
      );
      setBranches(res.data.data || []);
    } catch (error) {
      toast.error("Filiallarni yuklashda xatolik");
    } finally {
      setLoadingBranches(false);
    }
  };

  const handleLike = async (centerId: number) => {
    const token = localStorage.getItem("accessToken");
    if (!token) {
      toast.error("Tizimga kiring");
      return;
    }

    const isLiked = userLikes.includes(centerId);
    try {
      if (isLiked) {
        toast.error("Siz allaqachon yoqtirgansiz");
      } else {
        await axios.post(
          "http://localhost:7000/api/like",
          { educationalCenterID: centerId },
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        setUserLikes([...userLikes, centerId]);
        toast.success("Markaz yoqdi! ❤️");
      }
    } catch (error) {
      toast.error("Amal bajarilmadi");
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("accessToken");
    if (!token) {
      toast.error("Fikr qoldirish uchun tizimga kiring");
      return;
    }
    if (!commentText.trim()) return;

    setSubmittingComment(true);
    try {
      await axios.post(
        "http://localhost:7000/api/comment",
        {
          description: commentText,
          star: commentStar,
          educationalCenterID: selectedCenter?.id,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      toast.success("Fikringiz uchun rahmat!");
      setCommentText("");
      // Refresh center to show new comment
      if (selectedCenter) handleCenterClick(selectedCenter);
    } catch (error) {
      toast.error("Xatolik yuz berdi");
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleEnroll = async () => {
    if (!enrollingBranch || !selectedCenter) return;

    const token = localStorage.getItem("accessToken");
    if (!token) {
      toast.error("Kursga yozilish uchun tizimga kiring");
      navigate("/login");
      return;
    }

    setIsEnrolling(true);
    try {
      await axios.post(
        "http://localhost:7000/api/reception",
        {
          educationalCenterID: selectedCenter.id,
          branchID: enrollingBranch.id,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      toast.success("Muvaffaqiyatli ro'yxatdan o'tdingiz!");
      setShowEnrollModal(false);
      navigate("/my-courses");
    } catch (error: any) {
      toast.error(
        error.response?.data?.message || "Ro'yxatdan o'tishda xatolik",
      );
    } finally {
      setIsEnrolling(false);
    }
  };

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
        <div className="absolute top-[-10%] left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[150px]"></div>
        <div className="absolute bottom-[-10%] right-[10%] w-[50%] h-[50%] rounded-full bg-fuchsia-600/10 blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto z-10">
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="p-3 glass-panel rounded-2xl hover:bg-white/5 transition-all group"
            >
              <svg
                className="w-6 h-6 text-white group-hover:-translate-x-1 transition-transform"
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
              O'quv <span className="text-gradient">Markazlari</span>
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Centers List (3/12) */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xl font-bold text-white mb-6 px-2 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-indigo-500 rounded-full"></span>
              Markazlar
            </h2>
            <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
              {centers.map((center) => (
                <button
                  key={center.id}
                  onClick={() => handleCenterClick(center)}
                  className={`w-full text-left p-4 rounded-2xl transition-all border group ${selectedCenter?.id === center.id ? "glass-panel border-indigo-500/50 bg-indigo-500/10" : "border-white/5 hover:bg-white/5 bg-white/[0.01]"}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.03] flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                      🏫
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-white truncate">
                        {center.name}
                      </p>
                      <p className="text-[10px] text-gray-500 flex items-center gap-1">
                        <svg
                          className="w-3 h-3"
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
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Details & Interactive Content (9/12) */}
          <div className="lg:col-span-9">
            {selectedCenter ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Center Hero */}
                <div className="glass-panel p-8 rounded-[3rem] bg-white/[0.02] border border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8">
                    <button
                      onClick={() => handleLike(selectedCenter.id)}
                      className={`p-4 rounded-2xl border transition-all ${userLikes.includes(selectedCenter.id) ? "bg-rose-500 border-rose-500 text-white" : "glass-panel border-white/10 text-gray-400 hover:text-rose-500"}`}
                    >
                      <svg
                        className="w-6 h-6"
                        fill={
                          userLikes.includes(selectedCenter.id)
                            ? "currentColor"
                            : "none"
                        }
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
                    </button>
                  </div>
                  <div className="flex flex-col md:flex-row gap-10 items-start">
                    <div className="w-full md:w-80 h-48 rounded-[2rem] overflow-hidden shadow-2xl relative group">
                      <img
                        src={selectedCenter.image}
                        alt={selectedCenter.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                    <div className="flex-1 pt-4">
                      <div className="flex justify-between items-start mb-6">
                        <h2 className="text-4xl font-black text-white uppercase tracking-tight">
                          {selectedCenter.name}
                        </h2>
                        <Link
                          to={`/courses/${selectedCenter.id}`}
                          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl text-xs transition-all shadow-lg shadow-indigo-600/20"
                        >
                          To'liq ko'rish
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">
                            Manzil
                          </p>
                          <p className="text-sm text-gray-200 font-medium">
                            {selectedCenter.address}
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5">
                          <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">
                            Aloqa
                          </p>
                          <p className="text-sm text-gray-200 font-medium">
                            {selectedCenter.phone}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Branches Grid */}
                <div>
                  <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 px-4">
                    <span className="w-2 h-8 bg-amber-500 rounded-full"></span>
                    Mavjud Filiallar
                  </h3>
                  {loadingBranches ? (
                    <div className="flex justify-center p-20 glass-panel rounded-[2rem]">
                      <div className="animate-spin h-12 w-12 border-4 border-indigo-500 border-t-transparent rounded-full"></div>
                    </div>
                  ) : branches.length === 0 ? (
                    <div className="glass-panel p-20 rounded-[3rem] text-center text-gray-500">
                      Ushbu markazda hozircha filiallar yo'q.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {branches.map((branch) => (
                        <div
                          key={branch.id}
                          onClick={() => setSelectedBranch(branch)}
                          className={`glass-panel p-8 rounded-[2.5rem] border transition-all cursor-pointer group relative overflow-hidden ${selectedBranch?.id === branch.id ? "border-indigo-500/50 bg-indigo-500/10" : "border-white/5 hover:border-indigo-500/30 hover:bg-white/[0.02]"}`}
                        >
                          <div className="flex justify-between items-start mb-6">
                            <h4 className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors">
                              {branch.name}
                            </h4>
                            <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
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
                            </span>
                          </div>
                          <p className="text-sm text-gray-400 mb-8 leading-relaxed line-clamp-2">
                            {branch.address}
                          </p>

                          <div className="flex items-center gap-4">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setEnrollingBranch(branch);
                                setShowEnrollModal(true);
                              }}
                              className="flex-1 py-4 btn-primary rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/20"
                            >
                              Yozilish
                            </button>
                            <div className="p-4 glass-panel rounded-2xl border border-white/10 text-gray-300">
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
                                  d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                                />
                              </svg>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Branch Details (Subjects & Fields) */}
                {selectedBranch && (
                  <div className="animate-in fade-in zoom-in-95 duration-500">
                    <div className="glass-panel p-10 rounded-[3rem] bg-indigo-600/[0.03] border border-indigo-500/20">
                      <div className="flex items-center gap-3 mb-10">
                        <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white text-lg">
                          ✨
                        </div>
                        <h3 className="text-2xl font-black text-white">
                          Yo'nalishlar va Kurslar: {selectedBranch.name}
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {/* Fields */}
                        <div>
                          <p className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-6">
                            Sohalar
                          </p>
                          <div className="space-y-4">
                            {selectedBranch.Fields?.map((field: any) => (
                              <div
                                key={field.id}
                                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 group hover:bg-white/[0.05] transition-all"
                              >
                                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                                  🎯
                                </div>
                                <span className="text-gray-200 font-bold">
                                  {field.name}
                                </span>
                              </div>
                            ))}
                            {(!selectedBranch.Fields ||
                              selectedBranch.Fields.length === 0) && (
                              <p className="text-gray-500 italic">
                                Sohalar topilmadi
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Subjects */}
                        <div>
                          <p className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-6">
                            Kurslar
                          </p>
                          <div className="space-y-4">
                            {selectedBranch.Subjects?.map((subject: any) => (
                              <div
                                key={subject.id}
                                className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 group hover:bg-white/[0.05] transition-all"
                              >
                                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                                  📚
                                </div>
                                <span className="text-gray-200 font-bold">
                                  {subject.name}
                                </span>
                              </div>
                            ))}
                            {(!selectedBranch.Subjects ||
                              selectedBranch.Subjects.length === 0) && (
                              <p className="text-gray-500 italic">
                                Kurslar topilmadi
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Comments Section */}
                <div className="pt-8">
                  <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 px-4">
                    <span className="w-2 h-8 bg-fuchsia-500 rounded-full"></span>
                    Fikrlar va Izohlar
                  </h3>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Add Comment Form */}
                    <div className="lg:col-span-1">
                      <div className="glass-panel p-8 rounded-3xl sticky top-8">
                        <h4 className="text-lg font-bold text-white mb-6">
                          Mening fikrim
                        </h4>
                        <form
                          onSubmit={handleCommentSubmit}
                          className="space-y-4"
                        >
                          <div className="flex gap-2 mb-4 justify-center">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setCommentStar(star)}
                                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${commentStar >= star ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30" : "bg-white/5 text-gray-600"}`}
                              >
                                ⭐
                              </button>
                            ))}
                          </div>
                          <textarea
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            placeholder="Markaz haqida fikringizni yozing..."
                            className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 min-h-[120px]"
                          ></textarea>
                          <button
                            type="submit"
                            disabled={submittingComment || !commentText.trim()}
                            className="w-full btn-primary py-4 rounded-xl font-bold text-sm flex justify-center items-center gap-2"
                          >
                            {submittingComment ? (
                              <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                            ) : (
                              "Yuborish"
                            )}
                          </button>
                        </form>
                      </div>
                    </div>

                    {/* Comments List */}
                    <div className="lg:col-span-2 space-y-4">
                      {selectedCenter.Comments &&
                      selectedCenter.Comments.length > 0 ? (
                        selectedCenter.Comments.map((comment: any) => (
                          <div
                            key={comment.id}
                            className="glass-panel p-6 rounded-[2rem] bg-white/[0.01] border border-white/5 flex gap-6 animate-in fade-in slide-in-from-right-4 duration-500"
                          >
                            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex-shrink-0 flex items-center justify-center text-xl font-bold text-indigo-400">
                              {comment.User?.fullName?.charAt(0) || "U"}
                            </div>
                            <div className="flex-1">
                              <div className="flex justify-between items-start mb-2">
                                <p className="font-bold text-white">
                                  {comment.User?.fullName || "Foydalanuvchi"}
                                </p>
                                <div className="flex gap-0.5">
                                  {[...Array(5)].map((_, i) => (
                                    <svg
                                      key={i}
                                      className={`w-3 h-3 ${i < comment.star ? "text-amber-400 fill-amber-400" : "text-gray-700"}`}
                                      viewBox="0 0 20 20"
                                    >
                                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                  ))}
                                </div>
                              </div>
                              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                                "{comment.description}"
                              </p>
                              <p className="text-[10px] text-gray-600 font-mono">
                                {new Date(
                                  comment.createdAt,
                                ).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="glass-panel p-20 rounded-[3rem] text-center text-gray-600 border border-dashed border-white/10">
                          Hozircha izohlar yo'q. Birinchi bo'lib fikringizni
                          qoldiring!
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-[70vh] flex flex-col items-center justify-center glass-panel rounded-[4rem] p-20 text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 blur-[100px] -z-10"></div>
                <div className="text-8xl mb-8 animate-bounce">👈</div>
                <h2 className="text-3xl font-black text-white mb-4">
                  Markazni tanlang
                </h2>
                <p className="text-gray-500 max-w-sm mx-auto leading-relaxed">
                  Batafsil ma'lumot olish, filiallar bilan tanishish va
                  kurslarga yozilish uchun chap tarafdagi ro'yxatdan o'zingizga
                  yoqqan markazni tanlang.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Enrollment Confirmation Modal */}
      {showEnrollModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => !isEnrolling && setShowEnrollModal(false)}
          ></div>
          <div className="glass-panel w-full max-w-md p-10 rounded-[3rem] border border-white/10 relative animate-in fade-in zoom-in-95 duration-300">
            <div className="text-center">
              <div className="w-20 h-20 bg-indigo-500/10 rounded-3xl flex items-center justify-center text-4xl mb-8 mx-auto">
                📝
              </div>
              <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">
                Ro'yxatdan o'tish
              </h3>
              <p className="text-gray-400 mb-10 leading-relaxed">
                <span className="text-indigo-400 font-bold">
                  {selectedCenter?.name}
                </span>{" "}
                ning{" "}
                <span className="text-white font-bold">
                  {enrollingBranch?.name}
                </span>{" "}
                filialiga yozilishni tasdiqlaysizmi?
              </p>

              <div className="flex flex-col gap-4">
                <button
                  onClick={handleEnroll}
                  disabled={isEnrolling}
                  className="w-full py-4 btn-primary rounded-2xl font-bold flex items-center justify-center gap-2"
                >
                  {isEnrolling ? (
                    <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                  ) : (
                    "Tasdiqlash"
                  )}
                </button>
                <button
                  onClick={() => setShowEnrollModal(false)}
                  disabled={isEnrolling}
                  className="w-full py-4 glass-panel border border-white/10 text-gray-400 font-bold rounded-2xl hover:bg-white/5 transition-all"
                ></button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
