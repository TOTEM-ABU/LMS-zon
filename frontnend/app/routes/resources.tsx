import { useState, useEffect } from "react";
import { Link } from "react-router";
import axios from "axios";
import toast from "react-hot-toast";
import Footer from "../components/Footer";

export function meta() {
  return [
    { title: "LMS-Zon | O'quv Materiallari" },
    {
      name: "description",
      content: "Darsliklar, qo'llanmalar va video darslarni yuklab oling.",
    },
  ];
}

interface Resource {
  id: number;
  name: string;
  description: string;
  media: string;
  image: string;
  categoryID: number;
}

interface Category {
  id: number;
  name: string;
  image: string;
}

export default function Resources() {
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, resRes] = await Promise.all([
          axios.get("http://localhost:7000/api/resourceCategory"),
          axios.get("http://localhost:7000/api/resource"),
        ]);
        setCategories(catRes.data.data || []);
        setResources(resRes.data.data || []);
      } catch (error) {
        toast.error("Ma'lumotlarni yuklashda xatolik");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredResources = selectedCategory
    ? resources.filter((r) => r.categoryID === selectedCategory)
    : resources;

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
        <div className="mb-12 flex items-center gap-4">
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
            O'quv <span className="text-gradient">Manbalari</span>
          </h1>
        </div>

        {/* Categories Horizontal Scroll */}
        <div className="mb-12 overflow-x-auto pb-4 custom-scrollbar">
          <div className="flex gap-4 min-w-max">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-8 py-4 rounded-2xl font-bold transition-all border ${!selectedCategory ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30" : "glass-panel border-white/5 text-gray-400 hover:border-white/20"}`}
            >
              Barchasi
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-8 py-4 rounded-2xl font-bold transition-all border flex items-center gap-3 ${selectedCategory === cat.id ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/30" : "glass-panel border-white/5 text-gray-400 hover:border-white/20"}`}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.length > 0 ? (
            filteredResources.map((res) => (
              <div
                key={res.id}
                className="glass-panel p-6 rounded-[2.5rem] bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 transition-all group"
              >
                <div className="relative h-48 rounded-[2rem] overflow-hidden mb-6">
                  <img
                    src={res.image}
                    alt={res.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C14]/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 text-[10px] font-bold uppercase tracking-widest">
                      {categories.find((c) => c.id === res.categoryID)?.name}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors uppercase tracking-tight">
                  {res.name}
                </h3>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed line-clamp-2">
                  {res.description}
                </p>

                <div className="flex gap-3">
                  <a
                    href={res.media}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-4 btn-primary rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/20 text-center flex items-center justify-center gap-2"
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
                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      />
                    </svg>
                    Yuklab olish
                  </a>
                  <button className="p-4 glass-panel rounded-2xl border border-white/10 text-gray-400 hover:text-rose-500 hover:border-rose-500/30 transition-all">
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
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="lg:col-span-3 py-20 text-center glass-panel rounded-[3rem] border-dashed border-white/10">
              <div className="text-6xl mb-6">📚</div>
              <p className="text-gray-500 font-medium">
                Bu ruknda hozircha materiallar yo'q.
              </p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
