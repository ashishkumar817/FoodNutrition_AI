import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function CTA() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-blue-800 rounded-3xl p-10 lg:p-14 text-center relative overflow-hidden shadow-xl shadow-blue-500/10"
      >
        {/* Glowing Blobs inside card */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-400/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" style={{ animationDelay: "2.5s" }} />

        <div className="relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight"
          >
            Ready to Analyze Your Food?
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-6 text-blue-100 text-lg max-w-xl mx-auto"
          >
            Create an account and start identifying foods using Artificial Intelligence.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-10 flex justify-center gap-4 flex-wrap"
          >
            <Link
              to="/register"
              className="bg-white text-blue-600 px-8 py-3.5 rounded-xl font-bold shadow-md hover:scale-105 hover:shadow-lg hover:shadow-white/10 active:scale-97 transition-all duration-300 whitespace-nowrap"
            >
              Register
            </Link>

            <Link
              to="/login"
              className="border border-white/70 text-white bg-white/5 hover:bg-white/10 px-8 py-3.5 rounded-xl font-bold hover:scale-105 active:scale-97 transition-all duration-300 whitespace-nowrap"
            >
              Login
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default CTA;