import React from "react";

export default function OSProtocols() {
  const resources = {
    youtube: [
      { title: "Operating Systems Full Course", url: "https://www.youtube.com/watch?v=RozoeWzT7IM" },
      { title: "TCP/IP Explained", url: "https://www.youtube.com/watch?v=PpsEaqJV_A0" },
    ],
    official: [
      { title: "Linux Kernel Docs", url: "https://www.kernel.org/doc/" },
      { title: "IETF Protocol Docs (RFCs)", url: "https://www.rfc-editor.org/" },
    ],
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6">OS & Protocols Resources</h1>

      <h2 className="text-2xl font-semibold mt-6 mb-3">YouTube Tutorials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.youtube.map((item, index) => (
          <a key={index} href={item.url} target="_blank" className="p-4 border rounded-xl shadow hover:bg-indigo-50">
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
