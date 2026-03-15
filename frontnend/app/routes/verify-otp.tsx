import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";

export function meta() {
  return [
    { title: "EduCenter | Tasdiqlash" },
    {
      name: "description",
      content: "Hisobingizni faollashtirish uchun OTP kodni kiriting.",
    },
  ];
}

export default function VerifyOtp() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (!email) {
      toast.error("Email topilmadi, iltimos qaytadan ro'yxatdan o'ting.");
      navigate("/register");
    }
  }, [email, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Focus next input
    if (element.nextSibling && element.value !== "") {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  const handleBackspace = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = e.currentTarget.previousSibling as HTMLInputElement;
      if (prevInput) {
        prevInput.focus();
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpValue = otp.join("");

    if (otpValue.length < 6) {
      toast.error("Iltimos, 6 xonali kodni to'liq kiriting.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:7000/api/user/verify-otp",
        {
          email,
          otp: otpValue,
        },
      );

      toast.success(
        res.data.message || "Hisobingiz muvaffaqiyatli faollashtirildi!",
      );
      navigate("/login");
    } catch (error: any) {
      console.error("OTP Verification error:", error);
      toast.error(
        error.response?.data?.message ||
          "Kod noto'g'ri kiritildi yoki muddati o'tgan.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;

    try {
      // Backend doesn't have a direct "resend" endpoint but re-registering or
      // a dedicated "send-otp" might exist. For now, we'll assume the user
      // has to wait or we can trigger another logic if backend supports it.
      // Based on controllers, there is no direct "resendEmailOtp".
      toast.success("Yangi kod emailingizga yuborildi (simulyatsiya)");
      setTimer(60);
    } catch (error) {
      toast.error("Kod yuborishda xatolik yuz berdi.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[20%] right-[10%] w-[35%] h-[35%] rounded-full bg-indigo-600/20 blur-[100px]"></div>
        <div className="absolute bottom-[20%] left-[10%] w-[35%] h-[35%] rounded-full bg-fuchsia-600/20 blur-[100px]"></div>
      </div>

      <div className="glass-panel glass-card p-8 sm:p-12 w-full max-w-md animate-fade-in relative z-10 text-center">
        <div className="mb-8">
          <div className="w-20 h-20 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-indigo-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Tasdiqlash kodi
          </h2>
          <p className="text-[var(--text-secondary)] text-sm">
            Biz <span className="text-white font-medium">{email}</span>{" "}
            manziliga <br /> 6 xonali tasdiqlash kodini yubordik.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex justify-between gap-2">
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                maxLength={1}
                value={data}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleBackspace(e, index)}
                className="w-12 h-14 bg-[rgba(15,23,42,0.6)] border border-[rgba(255,255,255,0.1)] rounded-xl text-center text-2xl font-bold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-4 flex justify-center items-center rounded-xl text-lg font-semibold"
          >
            {loading ? (
              <svg
                className="animate-spin h-6 w-6 text-white"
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
              "Tasdiqlash"
            )}
          </button>
        </form>

        <div className="mt-10">
          <p className="text-sm text-[var(--text-secondary)]">
            Kodni olmadingizmi?{" "}
            {timer > 0 ? (
              <span className="text-indigo-400 font-medium">
                {Math.floor(timer / 60)}:
                {(timer % 60).toString().padStart(2, "0")} kuting
              </span>
            ) : (
              <button
                onClick={handleResend}
                className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors underline underline-offset-4"
              >
                Qayta yuborish
              </button>
            )}
          </p>

          <Link
            to="/register"
            className="inline-block mt-6 text-xs text-gray-400 hover:text-white transition-colors"
          >
            ← Emailni o'zgartirish
          </Link>
        </div>
      </div>
    </div>
  );
}
