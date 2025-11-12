import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const topicData = {
  fundamentals: {
    title: "Cybersecurity Fundamentals",
    sections: [
      { id: "cia-triad", heading: "Overview (CIA Triad)", text: "Confidentiality, Integrity, and Availability — the backbone of cybersecurity." },
      { id: "auth-access", heading: "Authentication & Access Control", text: "How we verify identities and manage permissions." },
      { id: "encryption-basics", heading: "Encryption Basics", text: "Understanding symmetric, asymmetric, and hashing techniques." },
    ],
  },
  "network-security": {
    title: "Network Security",
    sections: [
      { id: "network-basics", heading: "Network Basics", text: "How data flows through routers, switches, and protocols." },
      { id: "firewalls", heading: "Firewalls & Intrusion Detection", text: "Monitoring and controlling traffic to protect networks." },
      { id: "vpn", heading: "VPNs & Secure Communication", text: "Using tunneling and encryption for privacy." },
    ],
  },
  "ethical-hacking": {
    title: "Ethical Hacking",
    sections: [
      { id: "recon", heading: "Reconnaissance", text: "Gathering information about targets safely and legally." },
      { id: "vulnerability", heading: "Vulnerability Scanning", text: "Identifying weak spots before attackers do." },
      { id: "exploitation", heading: "Exploitation & Reporting", text: "Testing exploits ethically and documenting results." },
    ],
  },
  "cyber-awareness": {
    title: "Cyber Awareness",
    sections: [
      { id: "phishing", heading: "Phishing & Scams", text: "How to recognize and avoid online traps." },
      { id: "social-engineering", heading: "Social Engineering", text: "How attackers manipulate human psychology." },
      { id: "privacy", heading: "Privacy & Data Protection", text: "Ways to safeguard your personal information online." },
    ],
  },
};

const orderedTopics = ["fundamentals", "network-security", "ethical-hacking", "cyber-awareness"];

const TopicPage = () => {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const data = topicData[topicId];

  if (!data) return <div className="text-center py-20 text-gray-400">Topic not found</div>;

  const currentIndex = orderedTopics.indexOf(topicId);
  const nextTopic = orderedTopics[currentIndex + 1];

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="px-6 py-20 max-w-4xl mx-auto"
    >
      <h1 className="text-4xl font-bold text-cyan-400 mb-6">{data.title}</h1>
      <p className="text-gray-300 mb-8">Choose a chapter to explore in detail.</p>

      <div className="space-y-6">
        {data.sections.map((s) => (
          <motion.div
            key={s.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate(`/learn/${topicId}/${s.id}`)}
            className="bg-gray-900/60 cursor-pointer hover:border-cyan-400 transition-all p-5 rounded-lg border border-gray-800"
          >
            <h3 className="text-cyan-300 font-semibold mb-2">{s.heading}</h3>
            <p className="text-gray-300 text-sm">{s.text}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 flex gap-4">
        <button onClick={() => navigate(-1)} className="bg-transparent border border-gray-700 text-cyan-300 px-4 py-2 rounded-full">← Back</button>
        {nextTopic ? (
          <button onClick={() => navigate(`/learn/${nextTopic}`)} className="ml-auto bg-cyan-500 text-gray-900 px-5 py-2 rounded-full">Next Topic →</button>
        ) : (
          <button onClick={() => navigate("/")} className="ml-auto bg-cyan-500 text-gray-900 px-5 py-2 rounded-full">Finish</button>
        )}
      </div>
    </motion.section>
  );
};

export default TopicPage;
