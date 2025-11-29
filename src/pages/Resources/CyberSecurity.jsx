import React from "react";

export default function CyberSecurity() {
  const resources = {
    youtube: [
      { title: "Ethical Hacking Full Course", url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE" },
      { title: "Nmap Tutorial for Beginners", url: "https://www.youtube.com/watch?v=V7EBZtO2hU0" },
    ],
    official: [
      { title: "Kali Linux Docs", url: "https://www.kali.org/docs/" },
      { title: "OWASP Official Guides", url: "https://owasp.org/" },
    ],
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-red-800 mb-6">Cyber Security Resources</h1>

      {/* YouTube Section */}
      <h2 className="text-2xl font-semibold mt-6 mb-3">YouTube Tutorials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.youtube.map((item, index) => (
          <a key={index} href={item.url} target="_blank" className="p-5 border rounded-xl shadow hover:bg-red-50">
            <h3 className="font-semibold text-lg">{item.title}</h3>
          </a>
        ))}
      </div>

      {/* Official Docs Section */}
      <h2 className="text-2xl font-semibold mt-10 mb-3">Official Documentation</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.official.map((item, index) => (
          <a key={index} href={item.url} target="_blank" className="p-5 border rounded-xl shadow hover:bg-green-50">
            <h3 className="font-semibold text-lg">{item.title}</h3>
          </a>
        ))}
      </div>
    </div>
  );
}
