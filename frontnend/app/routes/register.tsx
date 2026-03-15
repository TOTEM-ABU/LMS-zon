import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";

export function meta() {
  return [
    { title: "LMS-Zon | Tizimga ro'yxatdan o'tish" },
    {
      name: "description",
      content: "LMS-Zon platformasida yangi hisob yarating.",
    },
  ];
}

interface Region {
  id: number;
  name: string;
}

export default function Register() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [regions, setRegions] = useState<Region[]>([]);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "+998",
    password: "",
    yearOfBirth: "",
    role: "User",
    regionID: "",
  });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  // Fetch regions on mount
  useEffect(() => {
    const fetchRegions = async () => {
      try {
        const res = await axios.get("http://localhost:7000/api/region");
        setRegions(res.data.data || []);
      } catch (error) {
        console.error("Viloyatlarni yuklashda xatolik:", error);
      }
    };
    fetchRegions();
  }, []);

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

    // Basic Age Validation (Backend requires >= 13 years old)
    const currentYear = new Date().getFullYear();
    const age = currentYear - Number(formData.yearOfBirth);
    if (age < 13) {
      toast.error(
        "Ro'yxatdan o'tish uchun yoshingiz 13 dan katta bo'lishi kerak!",
      );
      return;
    }
    if (age < 18) {
      toast.error(
        "Ro'yxatdan o'tish uchun yoshingiz 18 dan katta bo'lishi kerak!",
      );
      return;
    }

    if (!avatarFile) {
      toast.error("Iltimos, rasm (avatar) yuklang!");
      return;
    }

    try {
      setLoading(true);

      // Step 1: Upload Image
      const imagePayload = new FormData();
      imagePayload.append("image", avatarFile);

      const uploadRes = await axios.post(
        "http://localhost:7000/upload",
        imagePayload,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );

      const avatarUrl = uploadRes.data.url;

      // Step 2: Register User
      // Sanitize inputs to match strict Joi validation backend patterns
      const sanitizedPhone = formData.phone.replace(/\s+/g, "");
      const sanitizedFullName = formData.fullName.trim();

      const registerPayload = {
        ...formData,
        fullName: sanitizedFullName,
        phone: sanitizedPhone,
        yearOfBirth: Number(formData.yearOfBirth),
        regionID: Number(formData.regionID),
        avatar: avatarUrl,
      };

      const res = await axios.post(
        "http://localhost:7000/api/user/register",
        registerPayload,
      );

      toast.success(res.data.message || "Muvaffaqiyatli ro'yxatdan o'tdingiz!");
      navigate("/verify-otp", { state: { email: formData.email } });
    } catch (error: any) {
      console.error("Registration error:", error);
      const errorMsg =
        error.response?.data?.message ||
        error.response?.data?.error_message ||
        error.response?.data?.error ||
        "Ro'yxatdan o'tishda xatolik yuz berdi";

      toast.error(`Xatolik: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen py-12 px-4 flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-5%] left-[20%] w-[40%] h-[40%] rounded-full bg-violet-600/20 blur-[120px]"></div>
        <div className="absolute bottom-[0%] right-[10%] w-[35%] h-[35%] rounded-full bg-fuchsia-600/20 blur-[120px]"></div>
      </div>

      <div className="glass-panel glass-card p-6 md:p-10 w-full max-w-2xl animate-fade-in relative z-10">
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-block text-2xl font-black tracking-tighter text-white mb-2 hover:text-[#2C98D4] transition-colors flex items-center justify-center gap-2"
          >
            <div className="w-8 h-8 bg-[#2C98D4] text-white rounded-t-full rounded-bl-full rounded-br-sm rotate-45 flex items-center justify-center">
              <span className="font-bold text-lg -rotate-45 block">Z</span>
            </div>
            <span>
              LMS-<span className="text-[#2C98D4]">Zon</span>
            </span>
          </Link>
          <h2 className="text-2xl font-bold text-white mt-4">
            Ro'yxatdan o'tish
          </h2>
          <p className="text-[var(--text-secondary)] mt-2 text-sm">
            Ta'lim platformamizga qo'shiling va imkoniyatlardan foydalaning
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center justify-center mb-8">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="relative w-28 h-28 rounded-full border-2 border-dashed border-indigo-500/50 bg-[rgba(15,23,42,0.6)] flex items-center justify-center cursor-pointer overflow-hidden hover:border-indigo-400 transition-colors group"
            >
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt="Avatar Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <svg
                  className="w-8 h-8 text-indigo-400 group-hover:scale-110 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              )}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-white font-medium">
                  Rasm tanlash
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
            {avatarFile && (
              <p className="text-xs text-indigo-300 mt-2">{avatarFile.name}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Familiya va Ism
              </label>
              <input
                name="fullName"
                type="text"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full bg-[rgba(15,23,42,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="Eshmatov Toshmat"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Email manzil
              </label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[rgba(15,23,42,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="user@example.com"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Telefon raqam
              </label>
              <input
                name="phone"
                type="text"
                value={formData.phone}
                onChange={handleChange}
                className="w-full bg-[rgba(15,23,42,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="+998901234567"
                required
              />
            </div>

            {/* Year of Birth */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Tug'ilgan yil
              </label>
              <input
                name="yearOfBirth"
                type="number"
                value={formData.yearOfBirth}
                onChange={handleChange}
                min="1900"
                max={new Date().getFullYear()}
                className="w-full bg-[rgba(15,23,42,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="2000"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Parol
              </label>
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-[rgba(15,23,42,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                placeholder="••••••••"
                required
              />
              <p className="text-[10px] text-gray-400 mt-1">
                Kamida 8 belgi, Katta harf va raqam qatnashishi shart!
              </p>
            </div>

            {/* Region Select */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Viloyat / Hudud
              </label>
              <select
                name="regionID"
                value={formData.regionID}
                onChange={handleChange}
                className="w-full bg-[rgba(15,23,42,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none"
                required
              >
                <option value="" disabled className="bg-gray-800 text-gray-400">
                  Viloyatni tanlang
                </option>
                {regions.map((region) => (
                  <option
                    key={region.id}
                    value={region.id}
                    className="bg-gray-800 text-white"
                  >
                    {region.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3.5 mt-4 flex justify-center items-center rounded-xl"
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            ) : (
              "Ro'yxatdan o'tish"
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-[var(--text-secondary)] border-t border-[rgba(255,255,255,0.05)] pt-6">
          Allaqachon hisobingiz bormi?{" "}
          <Link
            to="/login"
            className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors"
          >
            Tizimga kirish
          </Link>
        </div>
      </div>
    </div>
  );
}
