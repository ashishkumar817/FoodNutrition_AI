import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import Card from "../components/common/Card";
import { FaRobot, FaUtensils, FaInfoCircle, FaServer, FaDatabase } from "react-icons/fa";

function About() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate-50 pt-36 pb-12 px-6 relative overflow-hidden">
        {/* Decorative backgrounds */}
        <div className="absolute top-1/4 left-1/10 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-[80px]" />
        <div className="absolute bottom-1/4 right-1/10 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[80px]" />

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-slate-800 tracking-tight">About FoodVision AI</h1>
            <p className="mt-4 text-slate-500 text-lg">
              Empowering healthy living through computer vision and deep learning.
            </p>
          </div>

          <div className="space-y-8">
            <Card title="Our Vision">
              <p className="text-slate-600 leading-8 text-base">
                FoodVision AI is designed to bridge the gap between AI and everyday nutrition. Keeping track of dietary intake is often tedious and manual. By utilizing state-of-the-art computer vision models, we make nutritional logging as simple as snapping a photo. Our system analyzes images, identifies the food item from 101 different categories, and instantly returns a breakdown of macronutrients (protein, carbs, fat) and calories.
              </p>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card title="Model Specifications">
                <div className="flex gap-4 items-start">
                  <FaRobot className="text-3xl text-blue-600 mt-1 shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">EfficientNetV2</h3>
                    <p className="text-slate-600 text-sm leading-6">
                      The core image recognition system is built on Google's EfficientNetV2 neural network architecture, trained on the comprehensive Food-101 dataset to ensure robust predictions.
                    </p>
                  </div>
                </div>
              </Card>

              <Card title="Nutrition Engine">
                <div className="flex gap-4 items-start">
                  <FaUtensils className="text-3xl text-emerald-500 mt-1 shrink-0" />
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">Detailed Statistics</h3>
                    <p className="text-slate-600 text-sm leading-6">
                      Every prediction is mapped to a verified food database containing exact measurements of Calories, Protein, Carbohydrates, and Fats to help you track your macros.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <Card title="Technology Stack">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
                  <FaInfoCircle className="text-2xl text-blue-600 mx-auto mb-2" />
                  <span className="font-semibold text-slate-700 text-sm">React 19 & Vite</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
                  <FaServer className="text-2xl text-purple-600 mx-auto mb-2" />
                  <span className="font-semibold text-slate-700 text-sm">Flask API</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
                  <FaRobot className="text-2xl text-cyan-600 mx-auto mb-2" />
                  <span className="font-semibold text-slate-700 text-sm">TensorFlow Keras</span>
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
                  <FaDatabase className="text-2xl text-emerald-600 mx-auto mb-2" />
                  <span className="font-semibold text-slate-700 text-sm">SQLite & SQLAlchemy</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;