import { FaCloudUploadAlt, FaRobot, FaHeartbeat, FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import TiltCard from "../common/TiltCard";

const steps = [
  {
    icon: <FaCloudUploadAlt className="text-4xl text-blue-600" />,
    title: "Upload Food",
    description: "Choose a food image from your device.",
    colorClasses: "border-blue-200/70 bg-blue-50/30 hover:bg-blue-50/45 hover:shadow-blue-200/40 hover:border-blue-400/80",
    iconBg: "bg-blue-50"
  },
  {
    icon: <FaRobot className="text-4xl text-indigo-600" />,
    title: "AI Prediction",
    description: "Our AI identifies the food from 101 categories.",
    colorClasses: "border-indigo-200/70 bg-indigo-50/30 hover:bg-indigo-50/45 hover:shadow-indigo-200/40 hover:border-indigo-400/80",
    iconBg: "bg-indigo-50"
  },
  {
    icon: <FaHeartbeat className="text-4xl text-emerald-600" />,
    title: "Nutrition",
    description: "Calories, Protein, Carbs and Fat are displayed.",
    colorClasses: "border-emerald-200/70 bg-emerald-50/30 hover:bg-emerald-50/45 hover:shadow-emerald-200/40 hover:border-emerald-400/80",
    iconBg: "bg-emerald-50"
  },
  {
    icon: <FaCheckCircle className="text-4xl text-amber-500" />,
    title: "Health Tips",
    description: "Receive dietary insights and recommendations.",
    colorClasses: "border-amber-200/70 bg-amber-50/30 hover:bg-amber-50/45 hover:shadow-amber-200/40 hover:border-amber-400/80",
    iconBg: "bg-amber-50"
  }
];

function HowItWorks() {
  return (
    <section id="how" className="py-28 bg-slate-50 relative overflow-hidden">
      {/* Visual background floats */}
      <div className="absolute top-1/3 right-1/10 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/3 left-1/10 w-80 h-80 bg-amber-100/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" style={{ animationDelay: "3s" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            How FoodVision AI Works
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="mt-4 text-slate-500 text-lg max-w-xl mx-auto"
          >
            Analyze your food in just four simple steps.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
              viewport={{ once: true }}
              className="h-full"
            >
              <TiltCard className={`h-full border rounded-3xl p-8 text-center bg-white shadow-md hover:shadow-xl transition-all duration-300 ${step.colorClasses}`}>
                <div className={`w-16 h-16 rounded-2xl ${step.iconBg} flex items-center justify-center mx-auto shadow-sm`}>
                  {step.icon}
                </div>

                <h3 className="text-2xl font-bold mt-6 text-slate-800">
                  {step.title}
                </h3>

                <p className="text-slate-500 mt-4 text-sm leading-relaxed">
                  {step.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;