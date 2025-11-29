// import React from "react";
// import logo from "../assets/logo.png";
// import { MdKeyboardArrowRight } from "react-icons/md";
// import { Link } from "react-router-dom";

// const NavBar = () => {
//   return (
//     <>
//       <nav className="w-full h-20 bg-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        
//         {/* Left: Logo */}
//         <div className="flex items-center gap-3">
//           <img src={logo} alt="Logo" className="h-14 m-2" />
//         </div>

//         {/* Center Menu */}
//         <ul className="flex items-center gap-8 text-lg font-medium cursor-pointer relative">

//           {/* Home */}
//           <li className="relative text-blue-950 opacity-90 hover:text-black pb-1">
//             <Link to="/">Home</Link>
//           </li>

//           {/* RESOURCE DROPDOWN */}
//           <li className="relative group text-blue-950 opacity-90 hover:text-black pb-1">

//             <span className="cursor-pointer"><Link to="/resource">Resource</Link></span>

//             {/* DROPDOWN MENU */}
//             {/* <div className="
//               absolute left-0 top-8 w-56 bg-white shadow-lg rounded-lg p-3 
//               hidden group-hover:block transition-all duration-200
//             ">
//               <ul className="space-y-2 text-base">

//                 <li className="hover:text-(--color-minsk-700) transition">
//                   <Link to="/resource/networking">Networking</Link>
//                 </li>

//                 <li className="hover:text-(--color-minsk-700) transition">
//                   <Link to="/resource/cybersecurity">Cyber Security</Link>
//                 </li>

//                 <li className="hover:text-(--color-minsk-700) transition">
//                   <Link to="/resource/webdev">Web Development</Link>
//                 </li>

//                 <li className="hover:text-(--color-minsk-700) transition">
//                   <Link to="/resource/tools">Cyber Tools</Link>
//                 </li>

//                 <li className="hover:text-(--color-minsk-700) transition">
//                   <Link to="/resource/os">OS & Protocols</Link>
//                 </li>

//               </ul>
//             </div> */}
//           </li>

//           {/* Startups */}
//           <li className="text-blue-950 opacity-90 hover:text-black pb-1">
//             <Link to="/startups">Startups</Link>
//           </li>

//         </ul>

//         {/* Right Button */}
//         <button className="flex items-center gap-2 font-medium bg-(--color-minsk-500) text-white hover:bg-amber-600 hover:shadow-xl h-12 px-5 py-2 rounded-full transition-all">
//           <Link to="/investor">Investor</Link>
//           <MdKeyboardArrowRight className="w-14 h-6" />
//         </button>
//       </nav>
//     </>
//   );
// };

// export default NavBar;



// import React from "react";
// import logo from "../assets/logo.png";
// import { MdKeyboardArrowRight } from "react-icons/md";
// import { Link } from "react-router-dom";

// const NavBar = () => {
//   return (
//     <>
//       <nav className="w-full h-20 bg-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        
//         {/* Left: Logo */}
//         <div className="flex items-center gap-3">
//           <img src={logo} alt="Logo" className="h-14 m-2" />
//         </div>

//         {/* Center Menu */}
//         <ul className="flex items-center gap-8 text-lg font-medium cursor-pointer relative">

//           <li className="relative text-blue-950 opacity-90  hover:text-(--color-yellow) pb-1">
//             <Link to="/">Home</Link>
//           </li>

//           <li className="relative text-blue-950 opacity-90  hover:text-(--color-fiery-orange-700) pb-1">
//             <Link to="/resource">Resource</Link>
//           </li>

//           {/* ⭐ NEW – NEWS LINK */}
//           <li className="relative text-blue-950 opacity-90 hover:text-(--color-minsk-700) pb-1">
//             <Link to="/news">News</Link>
//           </li>

//           <li className="text-blue-950 opacity-90  hover:text-(--color-shakespeare-700) pb-1">
//             <Link to="/startups">Startups</Link>
//           </li>

//         </ul>

//         {/* Right Button */}
//         <button className="flex items-center gap-2 font-medium bg-(--color-minsk-500) text-white hover:bg-amber-600 hover:shadow-xl h-12 px-5 py-2 rounded-full transition-all">
//           <Link to="/investor">Investor</Link>
//           <MdKeyboardArrowRight className="w-14 h-6" />
//         </button>
//       </nav>
//     </>
//   );
// };

// export default NavBar;



// import React from "react";
// import logo from "../assets/logo.png";

// const NavBar = ({ setSection }) => {
//   return (
//     <nav className="w-full h-20 bg-white shadow-md px-6 py-4 flex items-center justify-between sticky top-0 z-50">
      
//       <div className="flex items-center gap-3">
//         <img src={logo} alt="Logo" className="h-14 m-2" />
//       </div>

//       <ul className="flex items-center gap-8 text-lg font-medium cursor-pointer">

//         <li onClick={() => setSection("home")} className="text-blue-900 hover:text-blue-600">
//           Home
//         </li>

//         <li onClick={() => setSection("resource")} className="text-blue-900 hover:text-green-600">
//           Resource
//         </li>

//         <li onClick={() => setSection("events")} className="text-blue-900 hover:text-pink-600">
//           Event
//         </li>

//         <li onClick={() => setSection("news")} className="text-blue-900 hover:text-orange-600">
//           News
//         </li>

//         <li onClick={() => setSection("startups")} className="text-blue-900 hover:text-purple-600">
//           Startups
//         </li>

//         <li onClick={() => setSection("contact")} className="text-blue-900 hover:text-red-600">
//           Contact
//         </li>

//       </ul>

//       <button
//         onClick={() => setSection("investor")}
//         className="flex items-center gap-2 font-medium bg-blue-600 text-white hover:bg-blue-700 h-12 px-5 py-2 rounded-full"
//       >
//         Investor
//       </button>
//     </nav>
//   );
// };

// export default NavBar;


import React, { useState } from "react";
import logo from "../assets/logo.png";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

// Colors
const colors = {
  'minsk-900': '#1F2937',
  'my-sin-500': '#F59E0B',
  'my-sin-600': '#D97706',
  'protocols': '#10B981',
  'minsk-800': '#4C1D95',
};

const PlaceholderLogo = () => (
  <div className="flex items-center gap-3">
    <img src={logo} alt="Logo" className="h-14 m-2" />
  </div>
);

const NavBar = ({ setSection }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", section: "home", color: "#4F46E5" },
    { name: "Resource", section: "resource", color: colors['protocols'] },
    { name: "Event", section: "events", color: "#EC4899" },
    { name: "News", section: "news", color: colors['my-sin-500'] },
    { name: "Startups", section: "startups", color: colors['minsk-800'] },
    { name: "Contact", section: "contact", color: "#F87171" },
  ];

  const goTo = (section) => {
    setSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsMenuOpen(false);
  };


  return (
    <nav className="w-full bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

        {/* Logo */}
        <div className="cursor-pointer" onClick={() => goTo("home")}>
          <PlaceholderLogo />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-lg font-medium">
          {navItems.map((item) => (
            <li
              key={item.section}
              className="cursor-pointer font-medium"
              onClick={() => goTo(item.section)}
            >
              <motion.span whileHover={{ color: item.color, y: -2 }}>
                {item.name}
              </motion.span>
            </li>
          ))}
        </ul>

        {/* Desktop Investor Button */}
        <motion.button
          onClick={() => goTo("investor")}
          className="hidden md:flex items-center gap-2 font-bold text-white h-12 px-6 py-2 rounded-full"
          style={{ backgroundColor: colors['my-sin-500'] }}
          whileHover={{ backgroundColor: colors['my-sin-600'], scale: 1.05 }}
        >
          Investor Portal
        </motion.button>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden p-4 space-y-2">
          {navItems.map((item) => (
            <div
              key={item.section}
              className="py-2 px-3 font-semibold cursor-pointer"
              onClick={() => goTo(item.section)}
            >
              {item.name}
            </div>
          ))}

          <button
            className="w-full mt-4 py-2 rounded-lg font-bold text-white"
            style={{ backgroundColor: colors['my-sin-500'] }}
            onClick={() => goTo("investor")}
          >
            Investor Portal
          </button>
        </div>
      )}
    </nav>
  );
};

export default NavBar;

