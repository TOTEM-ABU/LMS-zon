import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    users: 0,
    centers: 0,
    branches: 0,
    resources: 0,
  });
  const [activeTab, setActiveTab] = useState<
    "centers" | "branches" | "resources" | "users"
  >("centers");
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("accessToken");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        // Simple role check (In a real app, this would be an API call)
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (payload.role !== "Admin" && payload.role !== "SuperAdmin") {
          toast.error("Sizda ushbu sahifaga kirish huquqi yo'q");
          navigate("/");
          return;
        }

        // Fetch Stats
        const [usersRes, centersRes, branchesRes, resourcesRes] =
          await Promise.all([
            axios.get("http://localhost:7000/api/user", {
              headers: { Authorization: `Bearer ${token}` },
            }),
            axios.get("http://localhost:7000/api/educationalCenter"),
            axios.get("http://localhost:7000/api/branch"),
            axios.get("http://localhost:7000/api/study-resource"),
          ]);

        setStats({
          users: usersRes.data.total || 0,
          centers: centersRes.data.data?.length || 0,
          branches: branchesRes.data.data?.length || 0,
          resources: resourcesRes.data.data?.length || 0,
        });

        fetchTabData(activeTab, token);
      } catch (error) {
        console.error("Dashboard error:", error);
        toast.error("Ma'lumotlarni yuklashda xatolik");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    if (token) fetchTabData(activeTab, token);
  }, [activeTab]);

  const fetchTabData = async (tab: string, token: string) => {
    try {
      let url = "";
      if (tab === "centers")
        url = "http://localhost:7000/api/educationalCenter";
      else if (tab === "branches") url = "http://localhost:7000/api/branch";
      else if (tab === "resources")
        url = "http://localhost:7000/api/study-resource";
      else if (tab === "users") url = "http://localhost:7000/api/user";

      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setData(res.data.data || res.data.rows || []);
    } catch (error) {
      toast.error("Tab ma'lumotlarini yuklashda xatolik");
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
    <div className="min-h-screen bg-[#0A0C14] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-white/[0.01] p-6 flex flex-col">
        <div className="mb-10 px-2">
          <h1 className="text-2xl font-black tracking-tighter text-gradient">
            ADMIN CENTER
          </h1>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { id: "centers", label: "Markazlar", icon: "🏫" },
            { id: "branches", label: "Filiallar", icon: "🏢" },
            { id: "resources", label: "Manbaalar", icon: "📚" },
            { id: "users", label: "Foydalanuvchilar", icon: "👥" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${activeTab === item.id ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20" : "text-gray-500 hover:bg-white/5 hover:text-gray-300"}`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <Link
          to="/"
          className="mt-auto flex items-center gap-3 px-4 py-3 text-sm text-gray-500 hover:text-white transition-colors"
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
              d="M10 19l-7-7 7-7"
            />
          </svg>
          Saytga qaytish
        </Link>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <header className="mb-12 flex justify-between items-end">
          <div>
            <p className="text-indigo-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2">
              Boshqaruv paneli
            </p>
            <h2 className="text-4xl font-black uppercase">
              {activeTab} Boshqaruvi
            </h2>
          </div>
          <div className="flex gap-4">
            <button className="btn-primary py-2.5 px-6 rounded-xl text-xs font-bold flex items-center gap-2">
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
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Yangi qo'shish
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { label: "Jami Users", count: stats.users, color: "bg-blue-500" },
            {
              label: "Markazlar",
              count: stats.centers,
              color: "bg-indigo-500",
            },
            {
              label: "Filiallar",
              count: stats.branches,
              color: "bg-emerald-500",
            },
            {
              label: "Manbaalar",
              count: stats.resources,
              color: "bg-amber-500",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="glass-panel p-6 rounded-3xl bg-white/[0.01] border border-white/5 group hover:border-white/10 transition-all"
            >
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-2">
                {stat.label}
              </p>
              <div className="flex items-center justify-between">
                <p className="text-3xl font-black">{stat.count}</p>
                <div
                  className={`w-8 h-8 rounded-lg ${stat.color} opacity-20 group-hover:opacity-40 transition-opacity`}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Data Table */}
        <div className="glass-panel rounded-[2rem] overflow-hidden border border-white/5">
          <table className="w-full text-left">
            <thead className="bg-white/[0.02] border-b border-white/5">
              <tr>
                <th className="px-8 py-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  Nomi / Ma'lumot
                </th>
                <th className="px-8 py-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                  ID / Qo'shimcha
                </th>
                <th className="px-8 py-6 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right">
                  Amallar
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {data.map((item: any) => (
                <tr
                  key={item.id}
                  className="hover:bg-white/[0.01] transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      {item.image ? (
                        <img
                          src={item.image}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xs font-bold">
                          {item.name?.charAt(0) ||
                            item.fullName?.charAt(0) ||
                            "?"}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-white group-hover:text-indigo-400 transition-colors">
                          {item.name || item.fullName}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {item.email || item.address || "Ma'lumot yo'q"}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="font-mono text-[10px] text-gray-500">
                      #{item.id}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex justify-end gap-2">
                      <button className="p-2 hover:bg-white/5 rounded-lg text-gray-400 transition-colors">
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
                            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                          />
                        </svg>
                      </button>
                      <button className="p-2 hover:bg-rose-500/10 rounded-lg text-rose-500 transition-colors">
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
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.length === 0 && (
            <div className="p-20 text-center text-gray-500 italic">
              Ma'lumotlar topilmadi
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
