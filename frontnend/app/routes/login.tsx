import { useState } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";

export function meta() {
  return [
    { title: "LMS-Zon | Tizimga kirish" },
    { name: "description", content: "LMS-Zon platformasiga tizimga kiring." },
  ];
}

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      toast.error("Iltimos, barcha maydonlarni to'ldiring");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:7000/api/user/login",
        formData,
      );

      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);

      const payload = JSON.parse(atob(res.data.accessToken.split(".")[1]));
      toast.success("Tizimga muvaffaqiyatli kirdingiz!");

      if (payload.role === "Admin" || payload.role === "SuperAdmin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/");
      }
    } catch (error: any) {
      console.error("Login error:", error);
      toast.error(
        error.response?.data?.message ||
          error.response?.data ||
          "Tizimga kirishda xatolik yuz berdi",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[10%] left-[10%] w-[30%] h-[30%] rounded-full bg-indigo-500/20 blur-[100px]"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[30%] h-[30%] rounded-full bg-cyan-500/20 blur-[100px]"></div>
      </div>

      <div className="glass-panel glass-card p-8 sm:p-10 w-full max-w-md animate-fade-in relative z-10">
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
          <h2 className="text-2xl font-bold text-white mt-4">Xush kelibsiz!</h2>
          <p className="text-[var(--text-secondary)] mt-2 text-sm">
            Tizimga kirish uchun ma'lumotlaringizni kiriting
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              className="block text-sm font-medium text-gray-300 mb-1.5"
              htmlFor="email"
            >
              Email manzil
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-[rgba(15,23,42,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="admin@example.com"
              disabled={loading}
              required
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                className="block text-sm font-medium text-gray-300"
                htmlFor="password"
              >
                Parol
              </label>
              <a
                href="#"
                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                Parolni unutdingizmi?
              </a>
            </div>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-[rgba(15,23,42,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              placeholder="••••••••"
              disabled={loading}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-3 flex justify-center items-center rounded-xl"
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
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
              "Kirish"
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-[var(--text-secondary)]">
          Hisobingiz yo'qmi?{" "}
          <Link
            to="/register"
            className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors"
          >
            Ro'yxatdan o'tish
          </Link>
        </div>
      </div>
    </div>
  );
}
