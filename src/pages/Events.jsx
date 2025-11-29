// import { motion } from "framer-motion";
// import React from "react";
// import {
//   MapPin,
//   Clock,
//   ArrowRightCircle,
//   Users,
//   Zap,
//   Lightbulb,
//   TrendingUp,
//   Handshake,
//   Code,
// } from "lucide-react";

// // 1. Custom CSS Variables for Vibrant, Tech-Hub Colors
// const globalStyles = `
//   @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
  
//   body {
//     font-family: 'Inter', sans-serif;
//     margin: 0;
//     padding: 0;
//     line-height: 1.5;
//   }
  
//   :root {
//     /* Minsk (Tech-Hub Violet/Indigo) */
//     --color-minsk-50: #f5f3ff; 
//     --color-minsk-300: #c4b5fd; 
//     --color-minsk-600: #7c3aed; 
//     --color-minsk-800: #4c1d95; 
//     --color-minsk-900: #3730a3; 

//     /* My Sin (Innovation Amber/Yellow) */
//     --color-my-sin-50: #fffdf5; 
//     --color-my-sin-300: #fcd34d; 
//     --color-my-sin-600: #d97706; 
//     --color-my-sin-900: #78350f; 

//     /* Fiery Orange (Scale Orange) */
//     --color-fiery-orange-50: #fff7ed; 
//     --color-fiery-orange-300: #fdba74; 
//     --color-fiery-orange-600: #ea580c; 
//     --color-fiery-orange-900: #9a3412; 

//     /* Japonica (Community Rose) */
//     --color-japonica-50: #fff1f2; 
//     --color-japonica-300: #fda4af; 
//     --color-japonica-600: #e11d48; 
//     --color-japonica-900: #881337; 

//     /* Shakespeare (Legal Sky Blue) */
//     --color-shakespeare-50: #f0f9ff; 
//     --color-shakespeare-300: #7dd3fc; 
//     --color-shakespeare-600: #0284c7; 
//     --color-shakespeare-900: #075985; 

//     /* Siren (Dev Teal) */
//     --color-siren-50: #f0fdfa; 
//     --color-siren-300: #5eead4; 
//     --color-siren-600: #0d9488; 
//     --color-siren-900: #0f766e; 
//   }
// `;

// const eventStyles = {
//   minsk: {
//     bgColor: "var(--color-minsk-50)",
//     text: "var(--color-minsk-900)",
//     accent: "var(--color-minsk-600)",
//     border: "var(--color-minsk-300)",
//   },
//   mySin: {
//     bgColor: "var(--color-my-sin-50)",
//     text: "var(--color-my-sin-900)",
//     accent: "var(--color-my-sin-600)",
//     border: "var(--color-my-sin-300)",
//   },
//   fieryOrange: {
//     bgColor: "var(--color-fiery-orange-50)",
//     text: "var(--color-fiery-orange-900)",
//     accent: "var(--color-fiery-orange-600)",
//     border: "var(--color-fiery-orange-300)",
//   },
//   japonica: {
//     bgColor: "var(--color-japonica-50)",
//     text: "var(--color-japonica-900)",
//     accent: "var(--color-japonica-600)",
//     border: "var(--color-japonica-300)",
//   },
//   shakespeare: {
//     bgColor: "var(--color-shakespeare-50)",
//     text: "var(--color-shakespeare-900)",
//     accent: "var(--color-shakespeare-600)",
//     border: "var(--color-shakespeare-300)",
//   },
//   siren: {
//     bgColor: "var(--color-siren-50)",
//     text: "var(--color-siren-900)",
//     accent: "var(--color-siren-600)",
//     border: "var(--color-siren-300)",
//   },
// };

// const eventsData = [
//   {
//     title: "Venture Capital Demo Day",
//     date: "12 Dec '25",
//     time: "2:00 PM",
//     location: "T-Hub Grand Arena",
//     details:
//       "High-potential startups pitch to investors for seed and Series A funding.",
//     icon: <TrendingUp />,
//     style: eventStyles.minsk,
//   },
//   {
//     title: "Founders & Co-Founders Mixer",
//     date: "18 Jan '26",
//     time: "6:00 PM",
//     location: "Tech Park Rooftop",
//     details:
//       "Networking evening for founders to build partnerships and exchange ideas.",
//     icon: <Users />,
//     style: eventStyles.japonica,
//   },
//   {
//     title: "MVP Design Sprint Workshop",
//     date: "25 Feb '26",
//     time: "9:00 AM",
//     location: "Innovation Lab A",
//     details:
//       "Hands-on workshop to conceptualize, prototype, and validate your Minimum Viable Product.",
//     icon: <Lightbulb />,
//     style: eventStyles.mySin,
//   },
//   {
//     title: "Go-to-Market Strategy Masterclass",
//     date: "10 Mar '26",
//     time: "10:00 AM",
//     location: "Online Webinar",
//     details:
//       "Learn strategies for pricing, launching, and scaling your product globally.",
//     icon: <Zap />,
//     style: eventStyles.fieryOrange,
//   },
//   {
//     title: "Legal & IP for Startups",
//     date: "05 Apr '26",
//     time: "1:00 PM",
//     location: "T-Hub Seminar Hall",
//     details:
//       "Guidance on Intellectual Property, legal structures, and compliance for early-stage companies.",
//     icon: <Handshake />,
//     style: eventStyles.shakespeare,
//   },
//   {
//     title: "SaaS Dev Productivity Hackathon",
//     date: "22-23 May '26",
//     time: "All Day",
//     location: "T-Hub Hall B",
//     details:
//     "A 24-hour code sprint focused on building scalable SaaS features and developer tools.",
//     icon: <Code />,
//     style: eventStyles.siren,
//   },
// ];

// const Button = ({ children, accentColor }) => (
//   <motion.button
//     className="mt-4 md:mt-0 flex items-center gap-2 px-5 py-2 font-semibold rounded-full text-white transition-all duration-300 shadow-lg whitespace-nowrap"
//     style={{ backgroundColor: accentColor || "var(--color-minsk-800)" }}
//     whileHover={{ scale: 1.05, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1)" }}
//     whileTap={{ scale: 0.97 }}
//   >
//     {children}
//     <ArrowRightCircle className="w-5 h-5" />
//   </motion.button>
// );

// // ===== ANIMATION FOR CARDS =====
// const itemVariants = {
//   hidden: { x: -50, opacity: 0 },
//   visible: {
//     x: 0,
//     opacity: 1,
//     transition: { type: "spring", stiffness: 70, damping: 10 },
//   },
// };

// const Events = () => {
//   return (
//     <div
//       className="min-h-screen w-full px-4 md:px-12 py-16 md:py-20"
//       style={{ backgroundColor: "var(--color-minsk-50)" }}
//     >
//       {/* HEADER */}
//       <motion.header
//         className="text-center mb-16 max-w-4xl mx-auto"
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//       >
//         <h1 className="text-4xl md:text-5xl font-extrabold mb-3 tracking-tight" style={{ color: "var(--color-minsk-900)" }}>
//           📈 Startup Ecosystem Events
//         </h1>
//         <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
//           Essential events designed to fund, build, and scale your high-growth venture in the next quarter.
//         </p>
//       </motion.header>

//       {/* EVENT CARDS */}
//       <motion.div
//         className="max-w-4xl mx-auto space-y-8"
//         initial="hidden"
//         animate="visible"
//         variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
//       >
//         {eventsData.map((event, index) => (
//           <motion.div
//             key={index}
//             variants={itemVariants}
//             className="p-6 md:p-8 rounded-3xl border-2 shadow-xl flex flex-col md:flex-row gap-6 transition-all duration-300 transform hover:scale-[1.01] hover:shadow-2xl"
//             style={{
//               backgroundColor: event.style.bgColor,
//               borderColor: event.style.border,
//             }}
//           >
//             {/* LEFT DATE COLUMN */}
//             <div className="md:w-1/4 shrink-0 border-b md:border-b-0 md:border-r pb-4 md:pr-6 flex md:flex-col items-center md:items-start justify-between"
//               style={{ borderColor: event.style.border }}
//             >
//               <div style={{ color: event.style.text }} className="text-center md:text-left">
//                 <p className="text-4xl md:text-5xl font-extrabold leading-none">
//                   {event.date.split(" ")[0]}
//                 </p>
//                 <p className="text-lg font-semibold opacity-90 mt-1">
//                   {event.date.split(" ")[1]}
//                 </p>
//               </div>

//               <div
//                 className="flex items-center gap-2 text-sm md:text-base font-bold mt-4"
//                 style={{ color: event.style.accent }}
//               >
//                 <Clock className="w-4 h-4 md:w-5 md:h-5" />
//                 {event.time}
//               </div>
//             </div>

//             {/* RIGHT CONTENT BLOCK */}
//             <div className="md:w-3/4 flex flex-col justify-between">
//               <div className="flex items-start justify-between mb-3">
//                 <h2
//                   className="text-xl md:text-2xl font-extrabold pr-4"
//                   style={{ color: event.style.text }}
//                 >
//                   {event.title}
//                 </h2>

//                 {/* Icon Circle */}
//                 <div
//                   className="p-3 rounded-full bg-white shadow-xl border shrink-0"
//                   style={{ borderColor: event.style.border, color: event.style.accent }}
//                 >
//                   {/* Ensure the icon is slightly larger and centered */}
//                   {React.cloneElement(event.icon, { className: "w-6 h-6 md:w-7 md:h-7" })}
//                 </div>
//               </div>

//               <p className="text-gray-700 mt-1 mb-4 leading-relaxed text-sm md:text-base">
//                 {event.details}
//               </p>

//               <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-y-2 pt-2 border-t" style={{borderColor: event.style.border}}>
//                 <p className="flex items-center gap-2 text-base font-medium text-gray-600">
//                   <MapPin className="w-5 h-5 shrink-0" style={{ color: event.style.accent }} />
//                   <span className="truncate">{event.location}</span>
//                 </p>

//                 <Button accentColor={event.style.accent}>Register Now</Button>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>
//     </div>
//   );
// };

// export default Events;



import { motion } from "framer-motion";
import React, { useState, useMemo } from "react";
import {
  MapPin,
  Clock,
  ArrowRightCircle,
  Users,
  Zap,
  Lightbulb,
  TrendingUp,
  Handshake,
  Code,
  Search,
  Calendar, 
  X,
  RefreshCw,
  MessageCircle, 
  Cpu, 
  Database, 
  Bitcoin, 
  DollarSign,
  Target,
} from "lucide-react";

// --- Date Helper ---
// These functions calculate 'Today' based on the system clock when the app runs.
const getTodayDateISO = () => {
    const today = new Date();
    const year = today.getFullYear();
    // Month is 0-indexed, so add 1
    const month = String(today.getMonth() + 1).padStart(2, '0'); 
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const getTodayDisplayDate = () => {
    const today = new Date();
    const day = String(today.getDate()).padStart(2, '0');
    const month = today.toLocaleString('en-US', { month: 'short' });
    const year = today.getFullYear().toString().slice(-2);
    return `${day} ${month} \'${year}`;
};

const TODAY_ISO = getTodayDateISO();
const TODAY_DISPLAY = getTodayDisplayDate();
// -------------------

// 1. Custom CSS Variables for Vibrant, Tech-Hub Colors
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
  
  body {
    font-family: 'Inter', sans-serif;
    margin: 0;
    padding: 0;
    line-height: 1.5;
  }
  
  :root {
    /* Minsk (Tech-Hub Violet/Indigo) */
    --color-minsk-50: #f5f3ff; 
    --color-minsk-300: #c4b5fd; 
    --color-minsk-600: #7c3aed; 
    --color-minsk-800: #4c1d95; 
    --color-minsk-900: #3730a3; 

    /* My Sin (Innovation Amber/Yellow) */
    --color-my-sin-50: #fffdf5; 
    --color-my-sin-300: #fcd34d; 
    --color-my-sin-600: #d97706; 
    --color-my-sin-900: #78350f; 

    /* Fiery Orange (Scale Orange) */
    --color-fiery-orange-50: #fff7ed; 
    --color-fiery-orange-300: #fdba74; 
    --color-fiery-orange-600: #ea580c; 
    --color-fiery-orange-900: #9a3412; 

    /* Japonica (Community Rose) */
    --color-japonica-50: #fff1f2; 
    --color-japonica-300: #fda4af; 
    --color-japonica-600: #e11d48; 
    --color-japonica-900: #881337; 

    /* Shakespeare (Legal Sky Blue) */
    --color-shakespeare-50: #f0f9ff; 
    --color-shakespeare-300: #7dd3fc; 
    --color-shakespeare-600: #0284c7; 
    --color-shakespeare-900: #075985; 

    /* Siren (Dev Teal) */
    --color-siren-50: #f0fdfa; 
    --color-siren-300: #5eead4; 
    --color-siren-600: #0d9488; 
    --color-siren-900: #0f766e; 
  }

  /* Custom styling for the date input to match the theme */
  .date-input {
    background-color: white;
    border: 2px solid var(--color-minsk-300);
    color: var(--color-minsk-900);
    transition: border-color 0.3s, opacity 0.3s;
  }
  .date-input:focus {
    outline: none;
    border-color: var(--color-minsk-600);
    box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.2);
  }
  .date-input:disabled {
    opacity: 0.6;
    background-color: #f8f8f8;
    cursor: not-allowed;
  }
`;

const eventStyles = {
  minsk: {
    bgColor: "var(--color-minsk-50)",
    text: "var(--color-minsk-900)",
    accent: "var(--color-minsk-600)",
    border: "var(--color-minsk-300)",
  },
  mySin: {
    bgColor: "var(--color-my-sin-50)",
    text: "var(--color-my-sin-900)",
    accent: "var(--color-my-sin-600)",
    border: "var(--color-my-sin-300)",
  },
  fieryOrange: {
    bgColor: "var(--color-fiery-orange-50)",
    text: "var(--color-fiery-orange-900)",
    accent: "var(--color-fiery-orange-600)",
    border: "var(--color-fiery-orange-300)",
  },
  japonica: {
    bgColor: "var(--color-japonica-50)",
    text: "var(--color-japonica-900)",
    accent: "var(--color-japonica-600)",
    border: "var(--color-japonica-300)",
  },
  shakespeare: {
    bgColor: "var(--color-shakespeare-50)",
    text: "var(--color-shakespeare-900)",
    accent: "var(--color-shakespeare-600)",
    border: "var(--color-shakespeare-300)",
  },
  siren: {
    bgColor: "var(--color-siren-50)",
    text: "var(--color-siren-900)",
    accent: "var(--color-siren-600)",
    border: "var(--color-siren-300)",
  },
};

const eventsData = [
  // --- PAST EVENTS (6) ---
  {
    title: "Angel Investor Meetup",
    rawDate: "2025-07-01", 
    date: "01 Jul '25",
    time: "6:30 PM",
    location: "Executive Lounge A",
    details:
      "A private networking session connecting early-stage founders with accredited angel investors.",
    icon: <DollarSign />,
    style: eventStyles.fieryOrange,
  },
  {
    title: "User Acquisition Tactics Q3",
    rawDate: "2025-08-20", 
    date: "20 Aug '25",
    time: "2:00 PM",
    location: "Online Webinar",
    details:
      "Deep dive into cost-effective strategies for acquiring high-quality initial users for your product.",
    icon: <Target />,
    style: eventStyles.mySin,
  },
  {
    title: "Series B Negotiation Workshop",
    rawDate: "2025-09-05", 
    date: "05 Sep '25",
    time: "9:00 AM",
    location: "Online (Invite Only)",
    details:
      "Advanced strategies for founder equity and valuation in high-growth funding rounds.",
    icon: <TrendingUp />,
    style: eventStyles.minsk,
  },
  {
    title: "Team Building Retreat & Strategy Session",
    rawDate: "2025-09-28", 
    date: "28 Sep '25",
    time: "All Day",
    location: "Mountain Resort",
    details:
      "An offsite event focused on strengthening team cohesion and defining 2026 objectives.",
    icon: <Users />,
    style: eventStyles.japonica,
  },
  {
    title: "SaaS Dev Productivity Hackathon",
    rawDate: "2025-10-15", 
    date: "15 Oct '25",
    time: "All Day",
    location: "T-Hub Hall B",
    details:
    "A 24-hour code sprint focused on building scalable SaaS features and developer tools.",
    icon: <Code />,
    style: eventStyles.siren,
  },
  {
    title: "Cloud Security & Compliance Seminar",
    rawDate: "2025-11-10", 
    date: "10 Nov '25",
    time: "10:00 AM",
    location: "Innovation Lab C",
    details:
      "Best practices for securing cloud environments and achieving industry compliance certifications (SOC 2, ISO).",
    icon: <Database />,
    style: eventStyles.shakespeare,
  },
  
  // --- TODAY'S EVENTS (5) ---
  // These events use the dynamic TODAY_ISO date generated by getTodayDateISO()
  {
    title: "Legal & IP for Startups",
    rawDate: TODAY_ISO, 
    date: TODAY_DISPLAY,
    time: "1:00 PM",
    location: "T-Hub Seminar Hall",
    details:
      "Guidance on Intellectual Property, legal structures, and compliance for early-stage companies.",
    icon: <Handshake />,
    style: eventStyles.shakespeare,
  },
  {
    title: "Growth Hacking Lunch & Learn",
    rawDate: TODAY_ISO, 
    date: TODAY_DISPLAY,
    time: "12:00 PM",
    location: "Founders' Cafeteria",
    details:
      "Quick 30-minute session on experimental marketing and rapid iteration techniques.",
    icon: <Zap />,
    style: eventStyles.fieryOrange,
  },
  {
    title: "Annual Community Pitch Night",
    rawDate: TODAY_ISO, 
    date: TODAY_DISPLAY,
    time: "7:00 PM",
    location: "Tech Park Auditorium",
    details:
      "Five of the top seed-stage startups present their solutions to the community and early-stage investors.",
    icon: <Lightbulb />,
    style: eventStyles.japonica,
  },
  {
    title: "Figma UI/UX Crash Course",
    rawDate: TODAY_ISO, 
    date: TODAY_DISPLAY,
    time: "3:30 PM",
    location: "Design Studio A",
    details:
      "Learn modern design system principles and rapid prototyping using Figma for your MVP.",
    icon: <Code />,
    style: eventStyles.siren,
  },
  {
    title: "Product Management Office Hours",
    rawDate: TODAY_ISO, 
    date: TODAY_DISPLAY,
    time: "10:00 AM",
    location: "Online (Slack Channel)",
    details:
      "1-on-1 sessions with senior PMs to discuss roadmaps, feature prioritization, and user feedback.",
    icon: <MessageCircle />,
    style: eventStyles.minsk,
  },

  // --- UPCOMING EVENTS (8) ---
  {
    title: "Venture Capital Demo Day",
    rawDate: "2025-12-12",
    date: "12 Dec '25",
    time: "2:00 PM",
    location: "T-Hub Grand Arena",
    details:
      "High-potential startups pitch to investors for seed and Series A funding.",
    icon: <TrendingUp />,
    style: eventStyles.minsk,
  },
  {
    title: "Serverless Architecture Deep Dive",
    rawDate: "2025-12-05", 
    date: "05 Dec '25",
    time: "11:00 AM",
    location: "Innovation Lab C",
    details:
      "Hands-on session on building cost-effective, infinitely scalable serverless backends using modern cloud functions.",
    icon: <Database />,
    style: eventStyles.siren,
  },
  {
    title: "Founders & Co-Founders Mixer",
    rawDate: "2026-01-18",
    date: "18 Jan '26",
    time: "6:00 PM",
    location: "Tech Park Rooftop",
    details:
      "Networking evening for founders to build partnerships and exchange ideas.",
    icon: <Users />,
    style: eventStyles.japonica,
  },
  {
    title: "PR and Media Relations for Early Stage",
    rawDate: "2026-02-01", 
    date: "01 Feb '26",
    time: "1:00 PM",
    location: "Online Webinar",
    details:
      "Strategies to secure your first major press coverage and manage public narrative effectively.",
    icon: <MessageCircle />,
    style: eventStyles.shakespeare,
  },
  {
    title: "MVP Design Sprint Workshop",
    rawDate: "2026-02-25",
    date: "25 Feb '26",
    time: "9:00 AM",
    location: "Innovation Lab A",
    details:
      "Hands-on workshop to conceptualize, prototype, and validate your Minimum Viable Product.",
    icon: <Lightbulb />,
    style: eventStyles.mySin,
  },
  {
    title: "Go-to-Market Strategy Masterclass",
    rawDate: "2026-03-10",
    date: "10 Mar '26",
    time: "10:00 AM",
    location: "Online Webinar",
    details:
      "Learn strategies for pricing, launching, and scaling your product globally.",
    icon: <Zap />,
    style: eventStyles.fieryOrange,
  },
  {
    title: "Web3 & Blockchain Future Summit",
    rawDate: "2026-03-20", 
    date: "20 Mar '26",
    time: "All Day",
    location: "Grand Convention Center",
    details:
      "A full-day conference exploring the intersection of decentralized technology and business application.",
    icon: <Bitcoin />,
    style: eventStyles.minsk,
  },
  {
    title: "AI Ethics Roundtable",
    rawDate: "2026-04-05", 
    date: "05 Apr '26",
    time: "1:00 PM",
    location: "Executive Lounge",
    details:
      "A high-level discussion on responsible AI development and minimizing bias in algorithms.",
    icon: <Cpu />,
    style: eventStyles.mySin,
  },
];

const Button = ({ children, accentColor, onClick, disabled }) => (
  <motion.button
    className="mt-4 md:mt-0 flex items-center gap-2 px-5 py-2 font-semibold rounded-full text-white transition-all duration-300 shadow-lg whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
    style={{ backgroundColor: accentColor || "var(--color-minsk-800)" }}
    whileHover={{ scale: disabled ? 1 : 1.05, boxShadow: disabled ? 'none' : "0 10px 15px -3px rgba(0, 0, 0, 0.2), 0 4px 6px -2px rgba(0, 0, 0, 0.1)" }}
    whileTap={{ scale: disabled ? 1 : 0.97 }}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
    <ArrowRightCircle className="w-5 h-5" />
  </motion.button>
);

const TimeFilterButton = ({ label, value, currentFilter, onClick, disabled }) => {
  const isActive = currentFilter === value;
  return (
    <motion.button
      className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 flex items-center gap-2 ${
        isActive
          ? 'text-white shadow-lg'
          : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
      } disabled:opacity-50 disabled:cursor-not-allowed`}
      style={{
        backgroundColor: isActive ? 'var(--color-minsk-600)' : 'white',
      }}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={() => onClick(value)}
      disabled={disabled}
    >
      {label}
    </motion.button>
  );
};

// ===== ANIMATION FOR CARDS =====
const itemVariants = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 70, damping: 10 },
  },
};

const Events = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [timeFilter, setTimeFilter] = useState("all"); // 'all', 'today', 'upcoming', 'past'
  
  const isDateFilterActive = !!selectedDate;
  const isRangeFilterActive = timeFilter !== 'all';

  // Handlers for clearing filters
  const handleClearDate = () => {
    setSelectedDate("");
  };

  const handleClearTimeFilter = () => {
    setTimeFilter("all");
  };

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedDate("");
    setTimeFilter("all");
  };
  
  // Handler for range filters (sets range and clears specific date)
  const handleTimeFilterChange = (filter) => {
    setSelectedDate(""); // Always clear specific date when a range filter is clicked
    
    // If clicking the active filter, set to 'all', otherwise set new filter
    if (timeFilter === filter) {
        setTimeFilter('all');
    } else {
        setTimeFilter(filter);
        // Special case: If 'Today' is selected, set the date picker to TODAY_ISO
        if (filter === 'today') {
            setSelectedDate(TODAY_ISO);
        }
    }
  };

  // Handler for specific date input (sets date and clears range filter)
  const handleSpecificDateChange = (e) => {
    const date = e.target.value;
    setSelectedDate(date);
    // If a specific date is selected (or cleared), ensure the range filter is reset
    setTimeFilter("all"); 
  };


  // Memoize the filtered list to optimize performance
  const filteredEvents = useMemo(() => {
    let list = eventsData;

    // --- Step 1: Apply Date/Time Filtering ---
    // If a specific date is set, it takes precedence regardless of timeFilter state
    if (selectedDate) {
        list = list.filter(event => event.rawDate === selectedDate);
    } else if (timeFilter !== 'all') {
        // Range Filter
        list = list.filter(event => {
            // All events matching today's date
            if (timeFilter === 'today') return event.rawDate === TODAY_ISO;
            // All events whose date is strictly later than today's date
            if (timeFilter === 'upcoming') return event.rawDate > TODAY_ISO; 
            // All events whose date is strictly earlier than today's date
            if (timeFilter === 'past') return event.rawDate < TODAY_ISO; 
            return true;
        });
    }

    // --- Step 2: Apply Text Search Filter ---
    if (searchTerm) {
      const lowerCaseSearch = searchTerm.toLowerCase();
      list = list.filter(event =>
        event.title.toLowerCase().includes(lowerCaseSearch) ||
        event.details.toLowerCase().includes(lowerCaseSearch) ||
        event.location.toLowerCase().includes(lowerCaseSearch)
      );
    }
    
    return list;
  }, [searchTerm, selectedDate, timeFilter]);


  return (
    <div
      className="min-h-screen w-full px-4 md:px-12 py-12 md:py-16"
      style={{ backgroundColor: "var(--color-minsk-50)" }}
    >
      <style>{globalStyles}</style>
      
      {/* HEADER */}
      <motion.header
        className="text-center mb-10 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3 tracking-tight" style={{ color: "var(--color-minsk-900)" }}>
          📈 Startup Ecosystem Events
        </h1>
        <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
          Today's Date: <span className="font-extrabold text-minsk-600" style={{ color: "var(--color-minsk-600)" }}>{TODAY_DISPLAY}</span> (ISO: {TODAY_ISO})
        </p>
        <p className="text-md text-gray-600 font-medium max-w-2xl mx-auto mt-2">
          Essential events designed to fund, build, and scale your high-growth venture.
        </p>
      </motion.header>

      {/* FILTER BAR (Search and Date Inputs) */}
      <motion.div
        className="max-w-4xl mx-auto mb-4 p-6 rounded-2xl shadow-xl flex flex-col md:flex-row gap-4 items-center"
        style={{ backgroundColor: "white", border: "2px solid var(--color-minsk-300)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search event title, location, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 pl-10 rounded-xl border-2 border-gray-200 focus:border-minsk-600 transition-colors"
            style={{ borderColor: "var(--color-minsk-300)" }}
          />
        </div>

        {/* Date Calendar Input (Icon removed, padding adjusted) */}
        <div className="relative flex items-center w-full md:w-auto md:shrink-0">
          <input
            type="date"
            value={selectedDate}
            onChange={handleSpecificDateChange}
            // Removed icon, using px-4 for clean alignment
            className="date-input w-full md:w-48 p-3 px-4 rounded-xl appearance-none cursor-pointer"
          />
        </div>

        {/* Clear All Filters Button */}
        {(searchTerm || isDateFilterActive || isRangeFilterActive) && (
          <motion.button
            onClick={handleClearFilters}
            className="flex items-center gap-1 px-4 py-3 text-sm font-semibold rounded-xl text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors shrink-0 w-full md:w-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <RefreshCw className="w-4 h-4" />
            Clear All Filters
          </motion.button>
        )}
      </motion.div>
      
      {/* TIME RANGE FILTER BUTTONS */}
      <motion.div
        className="max-w-4xl mx-auto mb-8 flex gap-3 flex-wrap items-center justify-center md:justify-start"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <TimeFilterButton 
            label="All Events" 
            value="all" 
            currentFilter={timeFilter} 
            onClick={() => handleTimeFilterChange('all')} 
        />
        <TimeFilterButton 
            label="Upcoming" 
            value="upcoming" 
            currentFilter={timeFilter} 
            onClick={() => handleTimeFilterChange('upcoming')} 
        />
        <TimeFilterButton 
            label="Today" 
            value="today" 
            currentFilter={timeFilter} 
            onClick={() => handleTimeFilterChange('today')} 
        />
        <TimeFilterButton 
            label="Previous" 
            value="past" 
            currentFilter={timeFilter} 
            onClick={() => handleTimeFilterChange('past')} 
        />
      </motion.div>


      {/* ACTIVE FILTERS DISPLAY - Shows selected date/time filter as a badge */}
      {(isDateFilterActive || isRangeFilterActive || searchTerm) && (
        <motion.div
          className="max-w-4xl mx-auto mb-8 flex gap-3 flex-wrap items-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
            <span className="text-sm font-semibold text-gray-600">Active Filters:</span>
            
            {/* Date/Time Filter Tag */}
            {(isDateFilterActive || isRangeFilterActive) && (
                <div
                    className="flex items-center gap-2 bg-minsk-600 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md transition-all duration-300"
                    style={{ backgroundColor: "var(--color-minsk-600)" }}
                >
                    <Calendar className="w-4 h-4" />
                    {isDateFilterActive 
                        ? (
                            <>
                                Date: {selectedDate}
                                <motion.button
                                    onClick={handleClearDate}
                                    className="p-0.5 rounded-full hover:bg-white/20 transition-colors"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    aria-label="Clear date filter"
                                >
                                    <X className="w-4 h-4" />
                                </motion.button>
                            </>
                        ) 
                        : (
                            <>
                                Range: {timeFilter.charAt(0).toUpperCase() + timeFilter.slice(1)}
                                <motion.button
                                    onClick={handleClearTimeFilter}
                                    className="p-0.5 rounded-full hover:bg-white/20 transition-colors"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    aria-label="Clear time range filter"
                                >
                                    <X className="w-4 h-4" />
                                </motion.button>
                            </>
                        )
                    }
                </div>
            )}

            {/* Search Term Tag */}
            {searchTerm && (
                <div
                    className="flex items-center gap-2 bg-minsk-600 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-md transition-all duration-300"
                    style={{ backgroundColor: "var(--color-minsk-600)" }}
                >
                    <Search className="w-4 h-4" />
                    Search: "{searchTerm}"
                </div>
            )}

        </motion.div>
      )}

      {/* EVENT CARDS */}
      <motion.div
        className="max-w-4xl mx-auto space-y-8"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
      >
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event, index) => (
            <motion.div
              key={event.title + event.date} 
              variants={itemVariants}
              className="p-6 md:p-8 rounded-3xl border-2 shadow-xl flex flex-col md:flex-row gap-6 transition-all duration-300 transform hover:scale-[1.01] hover:shadow-2xl"
              style={{
                backgroundColor: event.style.bgColor,
                borderColor: event.style.border,
              }}
            >
              {/* LEFT DATE COLUMN */}
              <div className="md:w-1/4 shrink-0 border-b md:border-b-0 md:border-r pb-4 md:pr-6 flex md:flex-col items-center md:items-start justify-between"
                style={{ borderColor: event.style.border }}
              >
                <div style={{ color: event.style.text }} className="text-center md:text-left">
                  <p className="text-4xl md:text-5xl font-extrabold leading-none">
                    {event.date.split(" ")[0]}
                  </p>
                  <p className="text-lg font-semibold opacity-90 mt-1">
                    {event.date.split(" ")[1]}
                  </p>
                </div>

                <div
                  className="flex items-center gap-2 text-sm md:text-base font-bold mt-4"
                  style={{ color: event.style.accent }}
                >
                  <Clock className="w-4 h-4 md:w-5 md:h-5" />
                  {event.time}
                </div>
              </div>

              {/* RIGHT CONTENT BLOCK */}
              <div className="md:w-3/4 flex flex-col justify-between">
                <div className="flex items-start justify-between mb-3">
                  <h2
                    className="text-xl md:text-2xl font-extrabold pr-4"
                    style={{ color: event.style.text }}
                  >
                    {event.title}
                  </h2>

                  {/* Icon Circle */}
                  <div
                    className="p-3 rounded-full bg-white shadow-xl border shrink-0"
                    style={{ borderColor: event.style.border, color: event.style.accent }}
                  >
                    {/* Ensure the icon is slightly larger and centered */}
                    {React.cloneElement(event.icon, { className: "w-6 h-6 md:w-7 md:h-7" })}
                  </div>
                </div>

                <p className="text-gray-700 mt-1 mb-4 leading-relaxed text-sm md:text-base">
                  {event.details}
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-y-2 pt-2 border-t" style={{borderColor: event.style.border}}>
                  <p className="flex items-center gap-2 text-base font-medium text-gray-600">
                    <MapPin className="w-5 h-5 shrink-0" style={{ color: event.style.accent }} />
                    <span className="truncate">{event.location}</span>
                  </p>

                  <Button accentColor={event.style.accent}>Register Now</Button>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center p-12 rounded-2xl bg-white shadow-lg"
            style={{ color: "var(--color-minsk-900)" }}
          >
            <h3 className="text-2xl font-bold mb-2">No Events Found</h3>
            <p className="text-gray-600">
              Try adjusting your search terms or clearing the active filters.
            </p>
            {(searchTerm || isDateFilterActive || isRangeFilterActive) && (
                <Button accentColor="var(--color-minsk-600)" onClick={handleClearFilters}>
                    Reset Filters
                </Button>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Events;