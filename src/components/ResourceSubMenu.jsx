import { Link, useLocation } from "react-router-dom";

export default function ResourceSubMenu() {
  const { pathname } = useLocation();

  const menu = [
    { name: "Networking", path: "/resource/networking" },
    { name: "Cyber Security", path: "/resource/cybersecurity" },
    { name: "Web Development", path: "/resource/webdev" },
    { name: "Cyber Tools", path: "/resource/tools" },
    { name: "OS & Protocols", path: "/resource/os" },
  ];

  return (
    <div className="w-full bg-white shadow-md py-4 px-6 flex gap-6 sticky top-20 z-40">
      {menu.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`text-lg font-medium pb-1 border-b-2 transition-all
            ${
              pathname === item.path
                ? "border-(--color-minsk-700) text-(--color-minsk-700)"
                : "border-transparent text-blue-900 hover:text-(--color-minsk-700)"
            }
          `}
        >
          {item.name}
        </Link>
      ))}
    </div>
  );
}
