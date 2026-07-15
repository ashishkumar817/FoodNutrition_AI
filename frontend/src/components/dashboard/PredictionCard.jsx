import Card from "../common/Card";
import {
  FaCheckCircle,
  FaRobot,
  FaChartLine,
} from "react-icons/fa";

const emojiMap = {
  pizza: "🍕",
  burger: "🍔",
  hamburger: "🍔",
  salad: "🥗",
  soup: "🥣",
  spaghetti: "🍝",
  carbonara: "🍝",
  bolognese: "🍝",
  sushi: "🍣",
  tacos: "🌮",
  ice_cream: "🍦",
  cake: "🍰",
  pie: "🥧",
  donut: "🍩",
  fries: "🍟",
  steak: "🥩",
  chop: "🥩",
  ribs: "🥩",
  chicken: "🍗",
  wings: "🍗",
  fish: "🐟",
  rice: "🍚",
  bread: "🍞",
  toast: "🍞",
  egg: "🥚",
  omelette: "🍳",
  waffle: "🧇",
  pancake: "🥞",
  macaron: "🧁",
  cookie: "🍪",
  cheese: "🧀",
  hot_dog: "🌭",
  sandwich: "🥪",
  lobster: "🦞",
  crab: "🦀",
  oysters: "🦪",
  shrimp: "🍤",
  ramen: "🍜",
  pho: "🍜",
  dumplings: "🥟",
  gyoza: "🥟",
  edamame: "🫛",
  hummus: "𫛛",
  guacamole: "🥑",
};

const getEmoji = (foodName) => {
  if (!foodName) return "🍲";
  const name = foodName.toLowerCase();
  for (const [key, emoji] of Object.entries(emojiMap)) {
    if (name.includes(key)) return emoji;
  }
  return "🍲";
};

export default function PredictionCard({ prediction }) {

  const getColor = (confidence) => {
    if (confidence >= 90) return "bg-emerald-500";
    if (confidence >= 70) return "bg-amber-500";
    return "bg-rose-500";
  };

  const foodName = prediction?.food ? prediction.food.replaceAll("_", " ") : "";

  return (

    <Card title="AI Prediction">

      {!prediction ? (

        <div className="flex flex-col items-center justify-center h-[400px]">

          <FaRobot
            className="text-6xl text-slate-300 mb-6 animate-pulse"
          />

          <h2 className="text-slate-700 text-2xl font-bold">
            No Prediction Yet
          </h2>

          <p className="text-slate-500 mt-3 text-center text-sm leading-6 max-w-xs">
            Upload a food image and let our AI recognize it.
          </p>

        </div>

      ) : (

        <>

          <div className="flex justify-center">

            <div className="w-28 h-28 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-6xl shadow-sm">
              {getEmoji(prediction.food)}
            </div>

          </div>

          <h1 className="text-center text-4xl font-extrabold text-slate-800 mt-6 capitalize">
            {foodName}
          </h1>

          <div className="mt-8">

            <div className="flex justify-between mb-2">

              <span className="text-slate-500 font-medium">
                Confidence
              </span>

              <span className="text-slate-700 font-bold">
                {prediction.confidence.toFixed(2)}%
              </span>

            </div>

            <div className="w-full bg-slate-100 rounded-full h-4">

              <div
                className={`${getColor(
                  prediction.confidence
                )} h-4 rounded-full transition-all duration-700`}

                style={{
                  width: `${prediction.confidence}%`
                }}
              />

            </div>

          </div>

          <div className="mt-8 space-y-4">

            <div className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl p-4">

              <div className="flex items-center gap-3">

                <FaCheckCircle className="text-emerald-500"/>

                <span className="text-slate-700 font-medium">
                  Status
                </span>

              </div>

              <span className="text-emerald-600 font-bold">
                Verified
              </span>

            </div>

            <div className="flex items-center justify-between bg-slate-50 border border-slate-100 rounded-xl p-4">

              <div className="flex items-center gap-3">

                <FaChartLine className="text-blue-500"/>

                <span className="text-slate-700 font-medium">
                  AI Confidence
                </span>

              </div>

              <span className="text-blue-600 font-bold">
                {prediction.confidence >= 80 ? "High" : prediction.confidence >= 50 ? "Medium" : "Low"}
              </span>

            </div>

          </div>

        </>

      )}

    </Card>

  );

}