import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaPlayCircle,
  FaFire,
  FaLeaf,
  FaRobot,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-slate-50 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[140px]" />

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 pt-36 pb-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}

        <div>

          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-1.5 mb-6">

            <FaRobot className="text-blue-600 text-sm"/>

            <span className="text-blue-700 text-xs font-semibold uppercase tracking-wider">

              AI Powered Food Recognition

            </span>

          </div>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 tracking-tight">

            Analyze Any Food

            <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">

              in Seconds

            </span>

          </h1>

          <p className="mt-6 text-slate-600 text-base lg:text-lg leading-relaxed max-w-xl">

            Upload any food image and instantly receive
            AI-powered nutrition analysis, calorie estimation,
            protein, carbohydrates, fat breakdown and
            personalized health insights.

          </p>

          <div className="mt-8 flex flex-row items-center gap-4">

            <Link
              to="/dashboard"
              className="group flex items-center gap-2.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-750 hover:to-cyan-550 px-6 py-3.5 rounded-xl font-bold text-base text-white shadow-md hover:shadow-blue-500/20 hover:shadow-lg hover:scale-105 transition-all duration-300 whitespace-nowrap"
            >

              Analyze Food

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <FaArrowRight size={14}/>
              </span>

            </Link>

            <button
              className="group flex items-center gap-2.5 border border-slate-200 bg-white hover:border-slate-300 px-6 py-3.5 rounded-xl text-base text-slate-700 font-semibold shadow-sm hover:bg-slate-50 hover:shadow-md hover:scale-103 transition-all duration-300 whitespace-nowrap"
            >

              <span className="transition-transform duration-300 group-hover:scale-115">
                <FaPlayCircle className="text-blue-600"/>
              </span>

              Watch Demo

            </button>

          </div>

          {/* Stats Section with Divider */}

          <div className="grid grid-cols-3 gap-6 mt-14 pt-8 border-t border-slate-200/80">

            <div>

              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">

                101+

              </h2>

              <p className="text-slate-500 text-sm mt-1 font-medium">

                Food Classes

              </p>

            </div>

            <div>

              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">

                99%

              </h2>

              <p className="text-slate-500 text-sm mt-1 font-medium">

                Accuracy

              </p>

            </div>

            <div>

              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">

                1 Sec

              </h2>

              <p className="text-slate-500 text-sm mt-1 font-medium">

                Prediction

              </p>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative px-4 animate-float">

          <div className="bg-white border border-slate-200/80 rounded-3xl shadow-xl p-6 lg:p-8 max-w-md mx-auto">

            <h2 className="text-xl font-bold text-slate-800 tracking-tight">

              Live AI Prediction

            </h2>

            <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-100 h-48 flex items-center justify-center text-6xl shadow-sm">

              🍕

            </div>

            <div className="mt-6">

              <h3 className="text-3xl font-extrabold text-slate-800">

                Pizza

              </h3>

              <div className="flex items-center justify-between text-sm font-semibold mt-3">
                <span className="text-slate-500">Confidence</span>
                <span className="text-emerald-600">99.11%</span>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-3 mt-2">

                <div
                  className="bg-emerald-500 h-3 rounded-full"
                  style={{ width: "99%" }}
                />
              </div>

            </div>

            {/* Redesigned Macro Badges: Inline, Spacious, White-space wrap fixed */}

            <div className="grid grid-cols-2 gap-4 mt-6">

              <div className="flex items-center gap-3 bg-rose-50 border border-rose-100 rounded-xl p-3 shadow-sm shadow-rose-100/30">

                <FaFire className="text-rose-500 text-lg shrink-0"/>

                <span className="text-rose-700 font-bold text-sm whitespace-nowrap">

                  266 kcal

                </span>

              </div>

              <div className="flex items-center gap-3 bg-emerald-50 border border-emerald-100 rounded-xl p-3 shadow-sm shadow-emerald-100/30">

                <FaLeaf className="text-emerald-500 text-lg shrink-0"/>

                <span className="text-emerald-700 font-bold text-sm whitespace-nowrap">

                  Protein 11g

                </span>

              </div>

            </div>

          </div>

          {/* Floating Badges — positioned outside card edges to avoid overlap */}

          <div className="absolute -left-6 -bottom-5 bg-white border border-slate-200/80 text-slate-700 font-bold text-xs rounded-2xl shadow-lg px-4 py-2.5 whitespace-nowrap z-10">

            ⭐ 99.11% Accuracy

          </div>

          <div className="absolute -right-4 -top-5 bg-cyan-600 text-white font-bold text-xs rounded-2xl shadow-lg px-4 py-2.5 whitespace-nowrap z-10">

            AI Verified

          </div>

        </div>

      </div>

    </section>
  );
}