import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaHistory,
  FaUser,
  FaSignOutAlt,
  FaUtensils,
} from "react-icons/fa";

export default function Sidebar({ activeTab, setActiveTab }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged out successfully");
    navigate("/login");
  };

  const menuItems = [
    { id: "overview", label: "Dashboard", icon: <FaHome /> },
    { id: "analyze", label: "Analyze Food", icon: <FaUtensils /> },
    { id: "history", label: "History", icon: <FaHistory /> },
    { id: "profile", label: "Profile & Goals", icon: <FaUser /> },
  ];

  return (
    <aside className="w-72 bg-white border-r border-slate-200 min-h-screen flex flex-col shrink-0">

      <div className="p-8">

        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-2">
          🍔 <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">FoodVision</span>
        </h1>

        <p className="text-slate-500 mt-2 text-xs font-semibold uppercase tracking-wider">
          AI Nutrition Advisor
        </p>

      </div>

      <nav className="flex-1 px-5 space-y-1">

        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 rounded-xl py-3.5 mb-1.5 transition-all duration-300 font-bold text-sm text-left hover:translate-x-1.5 ${
                isActive
                  ? "bg-blue-50/70 border-l-4 border-blue-600 text-blue-600 pl-3 shadow-sm"
                  : "text-slate-600 hover:bg-slate-50/80 hover:text-blue-600 pl-4"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          );
        })}

      </nav>

      <div className="p-5">

        <button 
          onClick={handleLogout}
          className="w-full bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl py-3 font-semibold flex items-center justify-center gap-3 transition"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </aside>
  );
}