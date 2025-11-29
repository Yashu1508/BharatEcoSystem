import React from "react";

export default function WebDev() {
  const resources = {
    youtube: [
      { title: "HTML–CSS–JS Full Course", url: "https://www.youtube.com/watch?v=3PHXvlpOkf4" },
      { title: "React Full Course", url: "https://www.youtube.com/watch?v=bMknfKXIFA8" },
    ],
    official: [
      { title: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/" },
      { title: "React Official Docs", url: "https://react.dev/" },
    ],
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-purple-800 mb-6">Web Development Resources</h1>

      <h2 className="text-2xl font-semibold mt-6 mb-3">YouTube Tutorials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.youtube.map((item, index) => (
          <a key={index} href={item.url} target="_blank" className="p-5 border rounded-xl shadow hover:bg-purple-50">
            <h3 className="font-semibold text-lg">{item.title}</h3>
          </a>
        ))}
      </div>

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
