import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const chapterData = {
  fundamentals: {
    "cia-triad": {
      title: "CIA Triad: Confidentiality, Integrity, and Availability",
      content: [
        { heading: "Confidentiality", text: "Ensures information is accessible only to authorized users. Implemented using encryption, passwords, and access control." },
        { heading: "Integrity", text: "Ensures data remains accurate and consistent. Techniques include hashing and digital signatures." },
        { heading: "Availability", text: "Ensures systems and data are available when needed. Achieved using backups, load balancing, and DDoS protection." },
      ],
    },
    "auth-access": {
      title: "Authentication & Access Control",
      content: [
        { heading: "Authentication", text: "Verifies the identity of a user (e.g., password, biometrics, OTP)." },
        { heading: "Authorization", text: "Determines user permissions after authentication." },
        { heading: "Least Privilege", text: "Users should have the minimum access necessary to perform tasks." },
      ],
    },
    "encryption-basics": {
      title: "Encryption Basics",
      content: [
        { heading: "Symmetric Encryption", text: "Same key for encryption and decryption. Example: AES." },
        { heading: "Asymmetric Encryption", text: "Public-private key pair. Example: RSA." },
        { heading: "Hashing", text: "One-way encryption ensuring data integrity. Example: SHA256." },
      ],
    },
  },

  "network-security": {
    "network-basics": {
      title: "Network Basics",
      content: [
        { heading: "How Data Travels", text: "Data is broken into packets and routed through switches, routers, and gateways." },
        { heading: "Protocols", text: "TCP/IP, HTTP, HTTPS, and DNS are key protocols for data communication." },
        { heading: "Vulnerabilities", text: "Man-in-the-middle, spoofing, and sniffing are common network attacks." },
      ],
    },
    "firewalls": {
      title: "Firewalls & Intrusion Detection",
      content: [
        { heading: "Firewalls", text: "Monitor and control network traffic based on security rules." },
        { heading: "IDS/IPS", text: "Detect (IDS) and prevent (IPS) intrusions in real-time." },
        { heading: "Packet Filtering", text: "Decides whether to allow or block traffic based on headers." },
      ],
    },
    "vpn": {
      title: "VPNs & Secure Communication",
      content: [
        { heading: "What is a VPN?", text: "Creates a secure tunnel between user and server, encrypting all data." },
        { heading: "Tunneling Protocols", text: "Protocols like PPTP, L2TP, and IPSec enable secure connections." },
        { heading: "Benefits", text: "Ensures privacy, avoids censorship, and secures public Wi-Fi use." },
      ],
    },
  },

  "ethical-hacking": {
    "recon": {
      title: "Reconnaissance",
      content: [
        { heading: "Passive Recon", text: "Gather data without direct interaction (WHOIS, Google Dorking)." },
        { heading: "Active Recon", text: "Interact with systems to get info (ping, port scans)." },
      ],
    },
    "vulnerability": {
      title: "Vulnerability Scanning",
      content: [
        { heading: "Automated Scanners", text: "Tools like Nessus or OpenVAS detect known vulnerabilities." },
        { heading: "Manual Assessment", text: "Cross-verifying results and reducing false positives." },
      ],
    },
    "exploitation": {
      title: "Exploitation & Reporting",
      content: [
        { heading: "Safe Exploits", text: "Use controlled environments to test vulnerabilities." },
        { heading: "Reporting", text: "Document findings, impact, and suggested fixes." },
      ],
    },
  },

  "cyber-awareness": {
    "phishing": {
      title: "Phishing & Scams",
      content: [
        { heading: "Email Phishing", text: "Fake emails trick users into giving personal info." },
        { heading: "Spear Phishing", text: "Targeted phishing attacks aimed at specific individuals." },
      ],
    },
    "social-engineering": {
      title: "Social Engineering",
      content: [
        { heading: "Psychological Tricks", text: "Attackers manipulate trust or fear to gain access." },
        { heading: "Examples", text: "Pretexting, baiting, and tailgating are common attacks." },
      ],
    },
    "privacy": {
      title: "Privacy & Data Protection",
      content: [
        { heading: "Strong Passwords", text: "Use long, unique passwords and enable 2FA." },
        { heading: "Data Sharing", text: "Be cautious when granting app permissions or sharing personal info." },
      ],
    },
  },
};

const ChapterPage = () => {
  const { topicId, chapterId } = useParams();
  const navigate = useNavigate();

  const topic = chapterData[topicId];
  const chapter = topic ? topic[chapterId] : null;

  if (!chapter) return <div className="text-center py-20 text-gray-400">Chapter not found</div>;

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="px-6 py-20 max-w-3xl mx-auto"
    >
      <button onClick={() => navigate(-1)} className="mb-6 bg-transparent border border-gray-700 text-cyan-300 px-4 py-2 rounded-full">
        ← Back to Topic
      </button>

      <h1 className="text-4xl font-bold text-cyan-400 mb-6">{chapter.title}</h1>

      <div className="space-y-6">
        {chapter.content.map((section, i) => (
          <div key={i} className="bg-gray-900/70 p-6 rounded-xl border border-gray-800 hover:border-cyan-400 transition-all">
            <h2 className="text-cyan-300 font-semibold mb-2">{section.heading}</h2>
            <p className="text-gray-300 text-sm leading-relaxed">{section.text}</p>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default ChapterPage;
