import React from "react";

export default function Tools() {
  const resources = {
    youtube: [
      { title: "Nmap Full Course", url: "https://www.youtube.com/watch?v=V7EBZtO2hU0" },
      { title: "Burp Suite Tutorial", url: "https://www.youtube.com/watch?v=8zG7a0x0I9Y" },
    ],
    official: [
      { title: "Nmap Docs", url: "https://nmap.org/book/man.html" },
      { title: "Burp Suite Docs", url: "https://portswigger.net/burp/documentation" },
    ],
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">Cyber Tools Resources</h1>

      <h2 className="text-2xl font-semibold mt-6 mb-3">YouTube Tutorials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.youtube.map((item, index) => (
          <a key={index} href={item.url} target="_blank" className="p-4 border rounded-xl shadow hover:bg-blue-50">
            {item.title}
          </a>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-3">Official Documentation</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.official.map((item, index) => (
          <a key={index} href={item.url} target="_blank" className="p-4 border rounded-xl shadow hover:bg-green-50">
            {item.title}
          </a>
        ))}
      </div>
    </div>
  );
}
