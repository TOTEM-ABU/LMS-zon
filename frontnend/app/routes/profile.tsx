import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";

export function meta() {
  return [
    { title: "LMS-Zon | Mening Profilim" },
    {
      name: "description",
      content: "Shaxsiy ma'lumotlarni tahrirlash va sozlamalar.",
    },
  ];
}

export default function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [regions, setRegions] = useState<any[]>([]);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [activeTab, setActiveTab] = useState<"info" | "likes" | "comments">(
    "info",
  );
  const [likes, setLikes] = useState<any[]>([]);
  const [comments, setComments] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    yearOfBirth: "",
    regionID: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const [userRes, regionsRes, likesRes, commentsRes] = await Promise.all([
          axios.get("http://localhost:7000/api/user/me", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:7000/api/region"),
          axios
            .get("http://localhost:7000/api/like/my-likes", {
              headers: { Authorization: `Bearer ${token}` },
            })
            .catch(() => null),
          axios
            .get("http://localhost:7000/api/comment/my-comments", {
              headers: { Authorization: `Bearer ${token}` },
            })
            .catch(() => null),
        ]);

        const userData = userRes.data.data;
        setUser(userData);
        setRegions(regionsRes.data.data || []);

        // Fix array unwrapping based on backend response structure (which returns the array directly)
        const likesData = likesRes
          ? Array.isArray(likesRes.data)
            ? likesRes.data
            : likesRes.data?.data || []
          : [];
        const commentsData = commentsRes
          ? Array.isArray(commentsRes.data)
            ? commentsRes.data
            : commentsRes.data?.data || []
          : [];

        setLikes(likesData);
        setComments(commentsData);
        setAvatarPreview(userData.avatar);
        setFormData({
          fullName: userData.fullName || "",
          email: userData.email || "",
          phone: userData.phone || "",
          yearOfBirth: userData.yearOfBirth?.toString() || "",
          regionID: userData.regionID?.toString() || "",
        });
      } catch (error) {
        console.error("Profile fetch error:", error);
        toast.error("Ma'lumotlarni yuklashda xatolik");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem("accessToken");

    try {
      setSaving(true);
      let avatarUrl = user.avatar;

      if (avatarFile) {
        const imagePayload = new FormData();
        imagePayload.append("image", avatarFile);
        const uploadRes = await axios.post(
          "http://localhost:7000/upload",
          imagePayload,
          {
            headers: { "Content-Type": "multipart/form-data" },
          },
        );
        avatarUrl = uploadRes.data.url;
      }

      const updatePayload = {
        ...formData,
        yearOfBirth: Number(formData.yearOfBirth),
        regionID: Number(formData.regionID),
        avatar: avatarUrl,
      };

      await axios.patch(
        `http://localhost:7000/api/user/${user.id}`,
        updatePayload,
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      toast.success("Profil muvaffaqiyatli yangilandi!");
      // Update local user state
      setUser({ ...user, ...updatePayload, avatar: avatarUrl });
    } catch (error: any) {
      console.error("Profile update error:", error);
      toast.error(
        error.response?.data?.message || "Yangilashda xatolik yuz berdi",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteComment = async (id: number) => {
    const token = localStorage.getItem("accessToken");
    try {
      await axios.delete(`http://localhost:7000/api/comment/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComments(comments.filter((c) => c.id !== id));
      toast.success("Izoh o'chirildi");
    } catch (error) {
      toast.error("O'chirishda xatolik");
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
        <div className="absolute top-[-5%] left-[20%] w-[40%] h-[40%] rounded-full bg-violet-600/10 blur-[120px]"></div>
        <div className="absolute bottom-[0%] right-[10%] w-[35%] h-[35%] rounded-full bg-fuchsia-600/10 blur-[120px]"></div>
      </div>

      <div className="max-w-5xl mx-auto z-10">
        <div className="mb-8 flex items-center gap-4">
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
          <h1 className="text-3xl font-black text-white tracking-tight">
            Shaxsiy <span className="text-gradient">Profil</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Avatar side */}
          <div className="lg:col-span-1">
            <div className="glass-panel p-8 rounded-3xl text-center">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative w-32 h-32 rounded-3xl mx-auto mb-6 border-2 border-dashed border-indigo-500/30 group cursor-pointer overflow-hidden"
              >
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-indigo-600/20 flex items-center justify-center text-indigo-400 text-3xl font-bold">
                    {user?.fullName?.charAt(0)}
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs text-white font-medium text-center px-2">
                    Rasm o'zgartirish
                  </span>
                </div>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              <h2 className="text-xl font-bold text-white mb-1">
                {user?.fullName}
              </h2>
              <p className="text-sm text-indigo-400 font-medium mb-6 uppercase tracking-wider">
                {user?.role}
              </p>

              <div className="space-y-2">
                <button
                  onClick={() => setActiveTab("info")}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === "info" ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" : "text-gray-400 hover:bg-white/5"}`}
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
                  Ma'lumotlar
                </button>
                <button
                  onClick={() => setActiveTab("likes")}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === "likes" ? "bg-rose-600 text-white shadow-lg shadow-rose-500/20" : "text-gray-400 hover:bg-white/5"}`}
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
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  Yoqtirilganlar ({likes.length})
                </button>
                <button
                  onClick={() => setActiveTab("comments")}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center gap-3 ${activeTab === "comments" ? "bg-amber-600 text-white shadow-lg shadow-amber-500/20" : "text-gray-400 hover:bg-white/5"}`}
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
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012-2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                  Izohlar ({comments.length})
                </button>
              </div>
            </div>
          </div>

          {/* Details side */}
          <div className="lg:col-span-3">
            <div className="glass-panel p-8 rounded-3xl min-h-[500px]">
              {activeTab === "info" && (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6 animate-in fade-in duration-300"
                >
                  <h3 className="text-xl font-bold text-white mb-6">
                    Shaxsiy ma'lumotlar
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        To'liq ism
                      </label>
                      <input
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Email manzil
                      </label>
                      <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Telefon
                      </label>
                      <input
                        name="phone"
                        type="text"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Tug'ilgan yil
                      </label>
                      <input
                        name="yearOfBirth"
                        type="number"
                        value={formData.yearOfBirth}
                        onChange={handleChange}
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-400 mb-2">
                        Viloyat
                      </label>
                      <select
                        name="regionID"
                        value={formData.regionID}
                        onChange={handleChange}
                        className="w-full bg-[#151724] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none"
                        required
                      >
                        <option value="">Viloyatni tanlang</option>
                        {regions.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={saving}
                      className="w-full btn-primary py-4 rounded-xl font-bold text-lg flex justify-center items-center"
                    >
                      {saving ? (
                        <div className="animate-spin h-6 w-6 border-3 border-white border-t-transparent rounded-full"></div>
                      ) : (
                        "O'zgarishlarni saqlash"
                      )}
                    </button>
                  </div>
                </form>
              )}

              {activeTab === "likes" && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-white mb-6">
                    Yoqtirilgan markazlar
                  </h3>
                  {likes.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                      Siz hali birorta markazni yoqtirmagansiz 💔
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {likes.map((like: any) => (
                        <Link
                          key={like.id}
                          to={`/courses`}
                          className="glass-panel p-4 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-all"
                        >
                          <div className="w-12 h-12 bg-rose-500/10 rounded-xl flex items-center justify-center text-rose-500">
                            ❤️
                          </div>
                          <div>
                            <p className="font-bold text-white">
                              {like.EducationalCenter?.name || "O'quv markazi"}
                            </p>
                            <p className="text-xs text-gray-500">
                              Viloyat:{" "}
                              {like.EducationalCenter?.Region?.name ||
                                "Aniqlanmagan"}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === "comments" && (
                <div className="animate-in fade-in duration-300">
                  <h3 className="text-xl font-bold text-white mb-6">
                    Mening izohlarim
                  </h3>
                  {comments.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                      Siz hali birorta izoh qoldirmagansiz 💬
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {comments.map((comment: any) => (
                        <div
                          key={comment.id}
                          className="glass-panel p-6 rounded-2xl bg-white/[0.01] border border-white/5"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <p className="text-sm font-bold text-indigo-400 mb-1">
                                {comment.EducationalCenter?.name ||
                                  "O'quv markazi"}
                              </p>
                              <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <svg
                                    key={i}
                                    className={`w-3 h-3 ${i < comment.star ? "text-amber-400 fill-amber-400" : "text-gray-600"}`}
                                    viewBox="0 0 20 20"
                                  >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                              </div>
                            </div>
                            <button
                              onClick={() => handleDeleteComment(comment.id)}
                              className="p-2 hover:bg-rose-500/10 rounded-lg text-rose-500 transition-colors"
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
                                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                />
                              </svg>
                            </button>
                          </div>
                          <p className="text-gray-300 text-sm leading-relaxed italic">
                            "{comment.description}"
                          </p>
                          <p className="text-[10px] text-gray-500 mt-4 text-right">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
