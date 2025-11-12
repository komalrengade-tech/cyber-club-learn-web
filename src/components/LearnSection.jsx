import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const topics = [
  {
    id: "fundamentals",
    title: "Cybersecurity Fundamentals",
    description: "Understand the core principles of cybersecurity: CIA triad, authentication, and encryption.",
    image: "cyber-security.png",
  },
  {
    id: "network-security",
    title: "Network Security",
    description: "Understand how data travels across networks and how to secure communication channels.",
    image: "https://cdn-icons-png.flaticon.com/512/3063/3063708.png",
  },
  {
    id: "ethical-hacking",
    title: "Ethical Hacking",
    description: "Explore how ethical hackers identify and fix vulnerabilities to make systems safer.",
    image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
  },
  {
    id: "cyber-awareness",
    title: "Cyber Awareness",
    description: "Discover how to stay safe online — recognize phishing, scams, and data misuse.",
    image: "cyber.png",
  },
];

const LearnSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative px-6 py-20 max-w-6xl mx-auto overflow-hidden">
      {/* Cyber grid background */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.2)_1px,transparent_1px)] bg-[length:40px_40px] pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-14 relative z-10"
      >
        <h1 className="text-5xl font-bold text-cyan-400">
         Start Your Cyber Security Journey
        </h1>
        <p className="text-gray-300 mt-3 max-w-2xl mx-auto text-lg">
          Explore cybersecurity concepts step by step — simplified for real learners, not robots.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
        {topics.map((topic, index) => (
          <motion.div
            key={topic.id}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="group relative bg-gray-900/80 rounded-2xl border border-gray-800 hover:border-cyan-400 transition-all p-6 backdrop-blur-lg overflow-hidden shadow-lg"
            onClick={() => navigate(`/learn/${topic.id}`)}
          >
            {/* Glow on hover */}
            <div className="absolute inset-0 bg-cyan-400 opacity-0 group-hover:opacity-10 transition-opacity blur-2xl"></div>

            {/* Icon */}
            <motion.img
              src={topic.image}
              alt={topic.title}
              className="w-16 mx-auto mb-4 opacity-80 group-hover:opacity-100 transition-all"
              whileHover={{ rotate: 5, scale: 1.05 }}
            />

            <h2 className="text-xl font-semibold text-cyan-300 mb-2 text-center">
              {topic.title}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-5 text-center">
              {topic.description}
            </p>
            <button className="block mx-auto bg-cyan-500 hover:bg-cyan-400 text-gray-900 font-medium py-2 px-5 rounded-full transition-all">
              Start Learning →
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default LearnSection;
