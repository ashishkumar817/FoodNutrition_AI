import Card from "../common/Card";
import {
  FaFire,
  FaDrumstickBite,
  FaBreadSlice,
  FaTint
} from "react-icons/fa";

export default function NutritionCard({ prediction, calorieGoal = "2000" }) {
  if (!prediction) {
    return (
      <Card title="Nutrition Facts">
        <div className="flex flex-col justify-center items-center h-[400px]">
          <FaFire className="text-6xl text-slate-200 mb-5 animate-pulse"/>
          <h2 className="text-xl font-extrabold text-slate-700">
            Nutrition Data
          </h2>
          <p className="text-slate-500 mt-2 text-center text-sm leading-relaxed max-w-xs">
            Analyze a food image to view detailed nutritional metrics.
          </p>
        </div>
      </Card>
    );
  }

  const nutrition = prediction.nutrition || {};

  // Safe parsing helper
  const parseVal = (str) => {
    if (!str) return 0;
    return parseInt(str.toString().replace(/[^0-9]/g, "")) || 0;
  };

  const calVal = parseVal(nutrition.Calories);
  const proteinVal = parseVal(nutrition.Protein);
  const carbsVal = parseVal(nutrition.Carbs);
  const fatVal = parseVal(nutrition.Fat);

  // Reference daily targets
  const proteinTarget = 80; // grams
  const carbsTarget = 250; // grams
  const fatTarget = 70; // grams
  const calTarget = parseInt(calorieGoal) || 2000;

  const calPercentage = Math.min(100, Math.round((calVal / calTarget) * 100));

  return (
    <Card title="Nutrition Facts">
      <div className="grid grid-cols-2 gap-4">

        {/* Calories Card */}
        <div className="bg-rose-50/40 border border-rose-100/60 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-500 text-sm font-semibold">Calories</h3>
            <FaFire className="text-rose-500 text-lg"/>
          </div>
          <p className="text-2xl font-extrabold text-slate-800 mt-2">
            {nutrition.Calories || "0 kcal"}
          </p>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
              <span>Goal Contribution</span>
              <span>{calPercentage}%</span>
            </div>
            <div className="w-full bg-rose-100/50 rounded-full h-1.5">
              <div 
                className="bg-rose-500 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${calPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Protein Card */}
        <div className="bg-emerald-50/40 border border-emerald-100/60 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-500 text-sm font-semibold">Protein</h3>
            <FaDrumstickBite className="text-emerald-500 text-lg"/>
          </div>
          <p className="text-2xl font-extrabold text-slate-800 mt-2">
            {nutrition.Protein || "0g"}
          </p>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
              <span>Ref Target: {proteinTarget}g</span>
              <span>{Math.min(100, Math.round((proteinVal / proteinTarget) * 100))}%</span>
            </div>
            <div className="w-full bg-emerald-100/50 rounded-full h-1.5">
              <div 
                className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (proteinVal / proteinTarget) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Carbs Card */}
        <div className="bg-amber-50/40 border border-amber-100/60 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-500 text-sm font-semibold">Carbs</h3>
            <FaBreadSlice className="text-amber-500 text-lg"/>
          </div>
          <p className="text-2xl font-extrabold text-slate-800 mt-2">
            {nutrition.Carbs || "0g"}
          </p>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
              <span>Ref Target: {carbsTarget}g</span>
              <span>{Math.min(100, Math.round((carbsVal / carbsTarget) * 100))}%</span>
            </div>
            <div className="w-full bg-amber-100/50 rounded-full h-1.5">
              <div 
                className="bg-amber-500 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (carbsVal / carbsTarget) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Fat Card */}
        <div className="bg-blue-50/40 border border-blue-100/60 rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-slate-500 text-sm font-semibold">Fat</h3>
            <FaTint className="text-blue-500 text-lg"/>
          </div>
          <p className="text-2xl font-extrabold text-slate-800 mt-2">
            {nutrition.Fat || "0g"}
          </p>
          <div className="mt-4">
            <div className="flex justify-between text-[10px] font-semibold text-slate-500 mb-1">
              <span>Ref Target: {fatTarget}g</span>
              <span>{Math.min(100, Math.round((fatVal / fatTarget) * 100))}%</span>
            </div>
            <div className="w-full bg-blue-100/50 rounded-full h-1.5">
              <div 
                className="bg-blue-500 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, (fatVal / fatTarget) * 100)}%` }}
              />
            </div>
          </div>
        </div>

      </div>

      <div className="mt-6 bg-slate-50 border border-slate-200/60 rounded-xl p-4">
        <h3 className="text-sm text-slate-800 font-bold mb-2">
          AI Nutrition Summary
        </h3>
        <p className="text-slate-600 leading-relaxed text-xs">
          This food item contains
          <span className="text-emerald-600 font-bold">
            {" "}{nutrition.Protein || "0g"}
          </span>
          {" "}of protein,
          <span className="text-amber-600 font-bold">
            {" "}{nutrition.Carbs || "0g"}
          </span>
          {" "}of carbohydrates, and
          <span className="text-blue-600 font-bold">
            {" "}{nutrition.Fat || "0g"}
          </span>
          {" "}of dietary fats, contributing to your daily energy target.
        </p>
      </div>
    </Card>
  );
}