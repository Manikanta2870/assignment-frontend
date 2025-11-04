import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="text-center mt-20">
      <motion.h1 className="text-5xl font-bold text-indigo-700 mb-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        Welcome to the Assignment Management System
      </motion.h1>
      <motion.p className="text-gray-600 text-lg mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
        Submit, track, and manage your assignments easily.
      </motion.p>
      <a href="/assignments" className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition">Get Started 🚀</a>
    </div>
  );
}
