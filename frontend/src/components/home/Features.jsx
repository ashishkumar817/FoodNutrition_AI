import { FaBrain, FaAppleAlt, FaBolt } from "react-icons/fa";
import { motion } from "framer-motion";
import TiltCard from "../common/TiltCard";

const features = [
  {
    icon: <FaBrain className="text-4xl text-blue-600" />,
    title: "AI Recognition",
    description:
      "Our deep learning model identifies 101 different food categories with high accuracy.",
    colorClasses: "border-blue-200/70 bg-blue-50/30 hover:bg-blue-50/45 hover:shadow-blue-200/40 hover:border-blue-400/80",
    iconBg: "bg-blue-50"
  },
  {
    icon: <FaAppleAlt className="text-4xl text-emerald-600" />,
    title: "Nutrition Analysis",
    description:
      "Instantly view calories, protein, carbohydrates and fat for the detected food.",
    colorClasses: "border-emerald-200/70 bg-emerald-50/30 hover:bg-emerald-50/45 hover:shadow-emerald-200/40 hover:border-emerald-400/80",
    iconBg: "bg-emerald-50"
  },
  {
    icon: <FaBolt className="text-4xl text-amber-500" />,
    title: "Fast Prediction",
    description:
      "Receive AI-powered predictions in just a few seconds.",
    colorClasses: "border-amber-200/70 bg-amber-50/30 hover:bg-amber-50/45 hover:shadow-amber-200/40 hover:border-amber-400/80",
    iconBg: "bg-amber-50"
  }
];

function Features() {
  return (
    <section id="features" className="py-28 bg-white relative overflow-hidden">
      {/* Background blobs for visual interest */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-emerald-100/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-slate-900 tracking-tight"
          >
            Why Choose FoodVision AI?
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="mt-4 text-slate-500 text-lg max-w-xl mx-auto"
          >
            Smart food recognition powered by Artificial Intelligence.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              viewport={{ once: true }}
              className="h-full"
            >
              <TiltCard className={`h-full border rounded-3xl p-8 text-center bg-white shadow-md hover:shadow-xl transition-all duration-300 ${feature.colorClasses}`}>
                <div className={`w-16 h-16 rounded-2xl ${feature.iconBg} flex items-center justify-center mx-auto shadow-sm`}>
                  {feature.icon}
                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-850">
                  {feature.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Features;