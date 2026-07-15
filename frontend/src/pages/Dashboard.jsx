import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import UploadCard from "../components/dashboard/UploadCard";
import PredictionCard from "../components/dashboard/PredictionCard";
import NutritionCard from "../components/dashboard/NutritionCard";
import { FaFire, FaUtensils, FaHistory, FaUser, FaTrash, FaSearch, FaChevronRight } from "react-icons/fa";

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [prediction, setPrediction] = useState(null);
  
  const [history, setHistory] = useState(() => {
    return JSON.parse(localStorage.getItem("scan_history")) || [];
  });

  const [calorieGoal, setCalorieGoal] = useState(() => {
    return localStorage.getItem("calorie_goal") || "2000";
  });

  const [searchTerm, setSearchTerm] = useState("");

  // Authentication check
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  // Handle saving predictions to history
  const handleNewPrediction = (newPred) => {
    setPrediction(newPred);
    
    // Parse calories safely
    const rawCal = newPred.nutrition?.Calories || "0 kcal";
    
    const historyItem = {
      id: Date.now(),
      food: newPred.food,
      confidence: newPred.confidence,
      calories: rawCal,
      protein: newPred.nutrition?.Protein || "N/A",
      carbs: newPred.nutrition?.Carbs || "N/A",
      fat: newPred.nutrition?.Fat || "N/A",
      date: new Date().toLocaleString(),
    };
    
    const updatedHistory = [historyItem, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("scan_history", JSON.stringify(updatedHistory));
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to clear your scan history?")) {
      setHistory([]);
      localStorage.removeItem("scan_history");
    }
  };

  const handleSaveGoal = (e) => {
    e.preventDefault();
    localStorage.setItem("calorie_goal", calorieGoal);
    alert("Calorie goal updated successfully!");
  };

  // Calculations for overview stats
  const totalScans = history.length;
  
  const averageCalories = totalScans > 0 
    ? Math.round(
        history.reduce((acc, curr) => {
          const val = parseInt(curr.calories) || 0;
          return acc + val;
        }, 0) / totalScans
      )
    : 0;

  const currentDayCal = history
    .filter(item => {
      const itemDate = new Date(item.id).toDateString();
      const today = new Date().toDateString();
      return itemDate === today;
    })
    .reduce((acc, curr) => acc + (parseInt(curr.calories) || 0), 0);

  const filteredHistory = history.filter(item => 
    item.food.toLowerCase().replaceAll("_", " ").includes(searchTerm.toLowerCase())
  );

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-8 animate-fade-in">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Total Analyzed</p>
                    <h3 className="text-3xl font-extrabold text-slate-800 mt-2">{totalScans} items</h3>
                  </div>
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                    <FaUtensils size={20} />
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Average Calories</p>
                    <h3 className="text-3xl font-extrabold text-slate-800 mt-2">{averageCalories} kcal</h3>
                  </div>
                  <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600">
                    <FaFire size={20} />
                  </div>
                </div>
              </Card>

              <Card>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Today's Intake</p>
                    <h3 className="text-3xl font-extrabold text-slate-800 mt-2">
                      {currentDayCal} / {calorieGoal} kcal
                    </h3>
                  </div>
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                    <FaFire size={20} />
                  </div>
                </div>
              </Card>
            </div>

            {/* Daily intake meter */}
            <Card title="Calorie Intake Progress">
              <div className="mt-2">
                <div className="flex justify-between text-slate-600 text-sm font-medium mb-2">
                  <span>Today's Logged Calories</span>
                  <span>{Math.round((currentDayCal / parseInt(calorieGoal)) * 100) || 0}% of daily limit</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-4">
                  <div 
                    className="bg-blue-600 h-4 rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(100, (currentDayCal / parseInt(calorieGoal)) * 100)}%` }}
                  />
                </div>
              </div>
            </Card>

            {/* Recent scans list */}
            <Card title="Recent Scans">
              {history.length === 0 ? (
                <div className="text-center py-10">
                  <FaHistory className="text-4xl text-slate-300 mx-auto mb-4" />
                  <p className="text-slate-500">No foods logged yet. Start by analyzing a food image!</p>
                  <button 
                    onClick={() => setActiveTab("analyze")} 
                    className="mt-4 text-blue-600 font-semibold hover:underline"
                  >
                    Go to Scanner
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {history.slice(0, 4).map((item) => (
                    <div key={item.id} className="py-4 flex items-center justify-between hover:bg-slate-50/50 px-2 rounded-xl transition">
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">
                          {item.food.toLowerCase().includes("pizza") ? "🍕" : item.food.toLowerCase().includes("burger") ? "🍔" : "🥗"}
                        </span>
                        <div>
                          <h4 className="font-bold text-slate-800 capitalize">{item.food.replaceAll("_", " ")}</h4>
                          <p className="text-xs text-slate-500 mt-1">{item.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-right">
                        <div>
                          <p className="font-semibold text-slate-700">{item.calories}</p>
                          <p className="text-xs text-emerald-600 mt-0.5">{item.confidence.toFixed(1)}% match</p>
                        </div>
                        <FaChevronRight className="text-slate-300" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>
        );

      case "analyze":
        return (
          <div className="grid xl:grid-cols-3 gap-8 animate-fade-in">
            <UploadCard setPrediction={handleNewPrediction} />
            <PredictionCard prediction={prediction} />
            <NutritionCard prediction={prediction} calorieGoal={calorieGoal} />
          </div>
        );

      case "history":
        return (
          <Card title="Scan Log History" className="animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              {/* Search Bar */}
              <div className="flex items-center border border-slate-200 rounded-xl px-4 py-2 w-full md:max-w-md bg-slate-55/50 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50 transition duration-200">
                <FaSearch className="text-slate-400 mr-3" />
                <input 
                  type="text"
                  placeholder="Search food logs..."
                  className="bg-transparent outline-none w-full text-slate-800 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {history.length > 0 && (
                <button 
                  onClick={handleClearHistory}
                  className="flex items-center justify-center gap-2 border border-rose-200 text-rose-600 hover:bg-rose-50 rounded-xl px-4 py-2.5 text-sm font-semibold transition"
                >
                  <FaTrash size={12} />
                  Clear All Logs
                </button>
              )}
            </div>

            {filteredHistory.length === 0 ? (
              <div className="text-center py-20">
                <FaHistory className="text-5xl text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500 text-lg">No matching logs found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-semibold text-sm">
                      <th className="pb-4">Food</th>
                      <th className="pb-4">Logged Date</th>
                      <th className="pb-4">Confidence</th>
                      <th className="pb-4">Calories</th>
                      <th className="pb-4">Macros (P / C / F)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredHistory.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition">
                        <td className="py-4 font-bold text-slate-800 capitalize">
                          {item.food.replaceAll("_", " ")}
                        </td>
                        <td className="py-4 text-slate-500 text-sm">{item.date}</td>
                        <td className="py-4 text-sm font-medium text-emerald-600">{item.confidence.toFixed(2)}%</td>
                        <td className="py-4 font-semibold text-slate-700">{item.calories}</td>
                        <td className="py-4 text-sm text-slate-600">
                          {item.protein} / {item.carbs} / {item.fat}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        );

      case "profile":
        return (
          <div className="grid md:grid-cols-3 gap-8 animate-fade-in">
            <div className="md:col-span-1 space-y-6">
              <Card>
                <div className="text-center py-6">
                  <div className="w-24 h-24 rounded-full bg-blue-500 text-white flex items-center justify-center text-3xl font-bold mx-auto shadow-sm">
                    {user.name ? user.name[0].toUpperCase() : "U"}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mt-4">{user.name || "User"}</h3>
                  <p className="text-slate-500 text-sm mt-1">{user.email || "user@foodvision.ai"}</p>
                </div>
              </Card>
            </div>

            <div className="md:col-span-2 space-y-6">
              <Card title="Dietary & Calorie Goals">
                <form onSubmit={handleSaveGoal} className="space-y-6">
                  <div>
                    <label className="text-sm font-semibold text-slate-700">Target Daily Calories (kcal)</label>
                    <input 
                      type="number"
                      placeholder="2000"
                      className="w-full mt-2 p-4 border border-slate-200 rounded-xl outline-none bg-slate-50/50 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition duration-200 text-slate-800"
                      value={calorieGoal}
                      onChange={(e) => setCalorieGoal(e.target.value)}
                    />
                  </div>
                  
                  <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 flex gap-3 text-blue-800 text-sm leading-6">
                    <FaUser className="mt-1 shrink-0 text-blue-600" />
                    <p>
                      Your daily target calorie metric is used in dashboard widgets to evaluate progress. Adjust it based on your fitness goals (bulking, cutting, or maintenance).
                    </p>
                  </div>

                  <Button type="submit">Update Calorie Target</Button>
                </form>
              </Card>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 p-10 overflow-y-auto">
        <Header />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {renderTabContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}