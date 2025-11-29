// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Book, Youtube, Globe, Cpu, Zap, Beaker, Terminal, ShieldHalf, Target,
//   BookOpen, Server, Layers, Code, Scroll, FileText, Bug, Brackets,
//   Atom, ArrowRight, Feather, Award, Bomb, MonitorDot
// } from "lucide-react";

// // --- CONSTANTS ---
// // The fixed image URL provided by the user to be used for all resource cards
//        const CARD_IMAGE_URL = "https://img.freepik.com/free-vector/data-center-isometric-flowchart_1284-17130.jpg?semt=ais_hybrid&w=740&q=80";

// // Component to inject custom scrollbar styles for WebKit browsers
// // This addresses the issue where the scrollbar is hidden by default in systems like macOS.
// const ScrollbarStyles = ({ color }) => (
//     // Note: We use <style jsx="true"> here to keep the styles scoped cleanly within the component
//     // and rely on the execution environment to handle the raw style injection.
//     <style>{`
//         .custom-scroll::-webkit-scrollbar {
//             height: 8px; /* Height for horizontal scrollbar */
//             width: 8px; /* Width for vertical scrollbar (not used here, but good practice) */
//         }
//         .custom-scroll::-webkit-scrollbar-track {
//             background: #f1f1f1;
//             border-radius: 10px;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb {
//             background: ${color};
//             border-radius: 10px;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb:hover {
//             background: #555;
//         }
//     `}</style>
// );


// // The main component, renamed to App for the single-file mandate
// export default function App() {
//   // --- Styling and Color Definitions based on user's palette ---
//   const colors = {
//     // Core Domain Colors
//     networking: '#3d37cb',      // Minsk 700 (Used for Networking)
//     protocols: '#23a646',       // Minsk 900 (Used for OS/Protocols)
//     security: '#b06c52',        // Siren 500 (Used for Cyber Security)
//     webdev: '#da7f26',          // Shakespeare 500 (Used for WebDev)
    
//     // Accent/Tool Colors
//     highlightYellow: '#fcb000', // My Sin 500 (Used for yellow accents)
//     highlightOrange: '#00b4e4', // Fiery Orange 500 (Used for Cyber Tools)
    
//     // Background & Grays
//     backgroundLight: '#e0e8ff', // Minsk 100
//     // If we wanted to use the other color, e.g., for an alternative background:
//     // secondaryAccent: '#c48168', // Japonica 500
//   };

//   // --- Consolidated Resource Data (Updated icon sizes to w-10 h-10) ---

//   const resources = {
//     Networking: {
//       title: "Networking & Infrastructure",
//       short_description: "Protocols, routing, and system architecture.", 
//       description: "Protocols, Architecture, and Practical Skills: Your guide to mastering the network layer.",
//       color: colors.networking, // Updated reference
//       data: [
//         {
//           title: "Computer Networking Full Course – 6 Hours",
//           url: "https://www.youtube.com/watch?v=IPv6",
//           icon: <Youtube className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Comprehensive 6-hour introductory course.",
//           summary: "A complete beginner-friendly networking course covering all major fundamentals in 6 hours, perfect for a deep dive."
//         },
//         {
//           title: "OSI Model & TCP/IP Explained Easily",
//           url: "https://www.youtube.com/watch?v=abcdef", 
//           icon: <Cpu className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Visual breakdown of the 7-layer model.",
//           summary: "Understand all 7 layers of the OSI model with visual examples and packet flow. Essential foundation."
//         },
//         {
//           title: "RFC Database (Internet Standards)",
//           url: "https://www.rfc-editor.org/",
//           icon: <Terminal className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "The authoritative source for protocol specifications.",
//           summary: "The authoritative source for internet protocol specifications (TCP, IP, HTTP, etc.)."
//         },
//         {
//           title: "Cisco Networking Docs (CCNA/CCNP)",
//           url: "https://www.cisco.com/c/en/us/solutions/index.html",
//           icon: <Globe className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Official documentation for routers and switches.",
//           summary: "Official Cisco documentation for routers, switches, protocols, and troubleshooting. Crucial for certification."
//         },
//         {
//           title: "Wireshark Network Analyzer",
//           url: "https://www.wireshark.org/",
//           icon: <Zap className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Tool for deep packet inspection and analysis.",
//           summary: "The world's foremost network protocol analyzer. Essential for deep packet inspection."
//         },
//         {
//           title: "Cisco Packet Tracer (Download)",
//           url: "https://www.netacad.com/courses/packet-tracer",
//           icon: <Beaker className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Virtual lab for practicing network configuration.",
//           summary: "Official simulation tool for practicing router and switch configuration in a virtual lab environment."
//         },
//       ]
//     },
//     CyberSecurity: {
//       title: "Cyber Security Fundamentals",
//       short_description: "Defense, ethical hacking, and vulnerability management.", 
//       description: "Ethical hacking, defense techniques, vulnerability management, and professional certifications.",
//       color: colors.security, // Updated reference
//       data: [
//         {
//           title: "Ethical Hacking Full Course",
//           url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE",
//           icon: <ShieldHalf className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Covers exploitation, defense, and post-exploitation.",
//           summary: "A comprehensive course covering reconnaissance, exploitation, post-exploitation, and defense."
//         },
//         {
//           title: "Nmap Tutorial for Beginners",
//           url: "https://www.youtube.com/watch?v=V7EBZtO2hU0",
//           icon: <Target className="w-10 h-10" style={{ color: colors.highlightOrange }} />,
//           description: "Introduction to network discovery and auditing.",
//           summary: "Learn network discovery and security auditing with the industry-standard Nmap tool."
//         },
//         {
//           title: "Kali Linux Docs",
//           url: "https://www.kali.org/docs/",
//           icon: <Terminal className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Official documentation for the pentesting distribution.",
//           summary: "The official documentation for the penetration testing distribution, Kali Linux."
//         },
//         {
//           title: "OWASP Official Guides",
//           url: "https://owasp.org/",
//           icon: <BookOpen className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Standards for secure software development.",
//           summary: "The Open Web Application Security Project's guides for secure software development and threat modeling."
//         },
//         {
//           title: "Security+ Certification Prep",
//           icon: <Award className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Resources for the CompTIA Security+ exam.",
//           url: "https://www.comptia.org/certifications/security",
//           summary: "Official objectives and resources for the CompTIA Security+ exam."
//         },
//         {
//           title: "Metasploit Framework Guide",
//           icon: <Bomb className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Guide to the popular exploitation framework.",
//           url: "https://docs.metasploit.com/docs/using-metasploit/basic/using-metasploit.html",
//           summary: "Learn how to use the world's most popular penetration testing framework."
//         },
//       ]
//     },
//     OSProtocols: {
//       title: "Operating Systems & Core Protocols",
//       short_description: "Linux, Windows, kernel, and communication standards.", 
//       description: "Deep dives into OS structure, kernel operations, and fundamental internet communication standards.",
//       color: colors.protocols, // Updated reference
//       data: [
//         {
//           title: "Operating Systems Full Course",
//           url: "https://www.youtube.com/watch?v=RozoeWzT7IM",
//           icon: <Server className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Covers process and memory management.",
//           summary: "Covers process management, memory management, file systems, and concurrency."
//         },
//         {
//           title: "TCP/IP Explained",
//           url: "https://www.youtube.com/watch?v=PpsEaqJV_A0",
//           icon: <Layers className="w-10 h-10" style={{ color: colors.highlightOrange }} />,
//           description: "Visual guide to the core internet stack.",
//           summary: "A visual explanation of the Transmission Control Protocol and Internet Protocol stack."
//         },
//         {
//           title: "Linux Kernel Docs",
//           url: "https://www.kernel.org/doc/",
//           icon: <Code className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Official documentation for kernel development.",
//           summary: "The official documentation for developers and administrators working with the Linux kernel."
//         },
//         {
//           title: "IETF Protocol Docs (RFCs)",
//           url: "https://www.rfc-editor.org/",
//           icon: <Scroll className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Database of Internet Engineering Task Force standards.",
//           summary: "Browse the Request for Comments database, the backbone of internet standards."
//         },
//         {
//           title: "Windows Administration Guide",
//           icon: <MonitorDot className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Official resources for Windows Server management.",
//           url: "https://learn.microsoft.com/en-us/windows-server/administration/get-started-with-windows-server",
//           summary: "Microsoft's official resources for managing Windows Server and desktop environments."
//         },
//         {
//           title: "Shell Scripting Tutorial",
//           icon: <FileText className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Learn to automate tasks in Linux/Unix.",
//           url: "https://www.shellscript.sh/",
//           summary: "Learn the basics of automating tasks in Linux and Unix environments using Bash."
//         },
//       ]
//     },
//     WebDev: {
//       title: "Web Development",
//       short_description: "Front-end, back-end, React, Next.js, and CSS frameworks.", 
//       description: "Front-end frameworks, core languages (HTML/CSS/JS), and modern development tooling.",
//       color: colors.webdev, // Updated reference
//       data: [
//         {
//           title: "HTML–CSS–JS Full Course",
//           url: "https://www.youtube.com/watch?v=3PHXvlpOkf4",
//           icon: <Brackets className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Covers the fundamental building blocks of the web.",
//           summary: "A fundamental course covering the building blocks of any modern website."
//         },
//         {
//           title: "React Full Course",
//           url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
//           icon: <Atom className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Master component architecture and state management.",
//           summary: "Master component-based architecture and state management with React hooks."
//         },
//         {
//           title: "MDN Web Docs",
//           url: "https://developer.mozilla.org/en-US/",
//           icon: <Globe className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "The definitive source for web standards and APIs.",
//           summary: "The definitive source for browser compatibility and specifications for web standards."
//         },
//         {
//           title: "React Official Docs",
//           url: "https://react.dev/",
//           icon: <Zap className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Official guide for modern React development.",
//           summary: "Official guide for modern React development."
//         },
//         {
//           title: "Next.js Official Docs",
//           icon: <ArrowRight className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Leading framework for full-stack React applications.",
//           url: "https://nextjs.org/docs",
//           summary: "Learn the leading framework for building full-stack, production-ready React applications."
//         },
//         {
//           title: "Tailwind CSS Docs",
//           icon: <Feather className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Utility-first CSS framework documentation.",
//           url: "https://tailwindcss.com/docs",
//           summary: "Master utility-first CSS for quickly building responsive and aesthetically pleasing interfaces."
//         },
//       ]
//     },
//     CyberTools: {
//       title: "Cyber Security Tools",
//       short_description: "Hands-on guides for Nmap, Wireshark, Burp Suite, and more.", 
//       description: "Hands-on guides and documentation for essential penetration testing and analysis tools.",
//       color: colors.highlightOrange, // Updated reference
//       data: [
//         {
//           title: "Nmap Full Course",
//           url: "https://www.youtube.com/watch?v=V7EBZtO2hU0",
//           icon: <Target className="w-10 h-10" style={{ color: colors.highlightOrange }} />,
//           description: "Deep dive into scanning and scripting techniques.",
//           summary: "A deep dive into Nmap scripting, scanning techniques, and output analysis."
//         },
//         {
//           title: "Burp Suite Tutorial",
//           url: "https://www.youtube.com/watch?v=8zG7a0x0I9Y",
//           icon: <Bug className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Learn web traffic interception and modification.",
//           summary: "Learn to intercept, analyze, and modify HTTP requests using the Burp Suite proxy tool."
//         },
//         {
//           title: "Nmap Official Docs",
//           url: "https://nmap.org/book/man.html",
//           icon: <Terminal className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Detailed command usage and options manual.",
//           summary: "The official manual pages providing detailed command usage and options for Nmap."
//         },
//         {
//           title: "Burp Suite Official Docs",
//           url: "https://portswigger.net/burp/documentation",
//           icon: <BookOpen className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Complete documentation for the Burp Suite platform.",
//           summary: "PortSwigger's complete documentation for using all features of the Burp Suite platform."
//         },
//       ]
//     }
//   };

//   const tabs = Object.keys(resources);
//   const [activeTab, setActiveTab] = useState(tabs[0]);

//   // Removed getPlaceholderUrl function as we are now using a fixed image URL.

//   // --- Reusable Card Component (UPDATED FOR 70/30 SPLIT) ---
//   const ResourceCard = ({ item, index, delayOffset, sectionColor }) => {
    
//     // Create a smaller version of the icon for the 30% area
//     // This allows us to resize the icon without changing the original data structure
//     const smallIcon = React.cloneElement(item.icon, { 
//         className: "w-6 h-6" // Smaller size for the icon within the badge
//     });
    
//     return (
//       <motion.a
//         href={item.url}
//         target="_blank"
//         rel="noopener noreferrer"
//         whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)" }}
//         whileTap={{ scale: 0.98 }}
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: index * 0.1 + delayOffset }}
//         // 1. Changed fixed height from h-[440px] to h-[360px] for medium size
//         className="bg-white rounded-xl overflow-hidden shadow-xl transition duration-300 block border-t-4 border-b-4 border-opacity-70 border-gray-200 hover:border-opacity-100 h-[360px] flex flex-col"
//         style={{
//           borderTopColor: sectionColor,
//           borderBottomColor: sectionColor,
//         }}
//       >
//         {/* Image Section - Set to 70% height */}
//         <div className="h-[70%] w-full overflow-hidden">
//           <img
//             // Using the fixed image URL now
//             src={CARD_IMAGE_URL} 
//             alt={`Visual for ${item.title}`}
//             // Fallback for placeholder image (using a generic one since the custom one was removed)
//             onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x200/94A3B8/ffffff?text=Resource+Visual'; }}
//             className="w-full h-full object-cover"
//           />
//         </div>
        
//         {/* Content Section - Set to 30% height, reduced padding and font sizes */}
//         <div className="px-4 py-3 h-[30%] flex flex-col justify-start overflow-hidden">
          
//           {/* Icon and Text Group (Horizontal layout to save vertical space) */}
//           <div className="flex items-start mb-1 flex-shrink-0">
//             {/* Icon Badge - Removed all custom background/shadow/border styles */}
//             <div 
//                 className="p-1.5 rounded-full inline-block flex-shrink-0" 
//             >
//                 {smallIcon}
//             </div>
            
//             {/* Title and Description */}
//             <div className="ml-3 min-w-0">
//                 {/* Title (Reduced font size, added truncate) - ADDED mb-1 HERE */}
//                 <h3 className="font-extrabold text-base leading-snug text-gray-900 truncate mb-1">
//                     {item.title}
//                 </h3>
                
//                 {/* Description (Reduced font size) */}
//                 <p className="text-xs font-semibold" style={{ color: sectionColor }}>
//                     {item.description}
//                 </p>
//             </div>
//           </div>

//           {/* Note: The detailed 'summary' has been removed to ensure the title and description fit within the 30% height constraint. */}
//           {/* If the summary is crucial, the height split will need to be adjusted. */}
//         </div>
//       </motion.a>
//     );
//   };

//   // --- Content Renderer based on Active Tab (MODIFIED FOR SEPARATION) ---
//   const ContentRenderer = ({ tabKey }) => {
//     const section = resources[tabKey];

//     if (!section) return <p className="text-gray-500">Content not found.</p>;

//     // 1. Separate items based on URL content
//     const youtubeVideos = section.data.filter(item => item.url.includes('youtube.com'));
//     const otherResources = section.data.filter(item => !item.url.includes('youtube.com'));

//     return (
//       <motion.div
//         key={tabKey}
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         exit={{ opacity: 0, x: -20 }}
//         transition={{ duration: 0.3 }}
//       >
//         <header className="mb-8">
//           <h2 className={`text-4xl font-black mb-2`} style={{ color: section.color }}>
//             {section.title}
//           </h2>
//           <p className="text-gray-600 text-lg">{section.description}</p>
//         </header>

//         {/* --- 1. Official Documentation & Tools Section --- */}
//         {otherResources.length > 0 && (
//           <div className="mb-12">
//             <h3 className="text-2xl font-bold mb-5 flex items-center text-gray-800">
//               <BookOpen className="w-6 h-6 mr-2" style={{ color: section.color }} />
//               Official Documentation & Tools
//             </h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {otherResources.map((item, index) => (
//                 <ResourceCard
//                   key={item.title} // Use title as key since it's unique per section
//                   item={item}
//                   index={index}
//                   delayOffset={0.05}
//                   sectionColor={section.color}
//                 />
//               ))}
//             </div>
//           </div>
//         )}

//         {/* --- 2. Video Tutorials Section --- */}
//         {youtubeVideos.length > 0 && (
//           <div>
//             <h3 className="text-2xl font-bold mb-5 flex items-center text-gray-800">
//               <Youtube className="w-6 h-6 mr-2" style={{ color: section.color }} />
//               Video Tutorials
//             </h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {youtubeVideos.map((item, index) => (
//                 <ResourceCard
//                   key={item.title} // Use title as key since it's unique per section
//                   item={item}
//                   index={index}
//                   delayOffset={0.05}
//                   sectionColor={section.color}
//                 />
//               ))}
//             </div>
//           </div>
//         )}

//         {otherResources.length === 0 && youtubeVideos.length === 0 && (
//             <p className="text-gray-500 italic">No resources available for this section.</p>
//         )}
//       </motion.div>
//     );
//   };

//   // --- Main App Component Structure ---
//   return (
//     <div className="p-4 sm:p-10 min-h-screen font-inter bg-white">
      
//       {/* Inject custom scrollbar styles for the navigation wrapper */}
//       <ScrollbarStyles color={colors.protocols} /> 
      
//       {/* Header - Now stretches full width */}
//       <header className="text-center mb-12 py-8 bg-white rounded-xl shadow-md border-b-4 border-gray-100">
//         {/* Internal container to keep text centered and readable */}
//         <div className="max-w-7xl mx-auto px-4 sm:px-0">
//           <h1 className="text-5xl font-black tracking-tight mb-3" style={{ color: colors.protocols }}> {/* Using deep blue for header text */}
//             Unified Computer Science Learning Hub
//           </h1>
//           <p className="text-xl text-gray-600 font-light">
//             Your single access point for top resources across critical technology domains.
//           </p>
//         </div>
//       </header>

//       {/* New Main Content Flex Container (Sidebar on large screens + Content) - Stretches full width */}
//       <div className="flex flex-col lg:flex-row lg:space-x-8">

//           {/* Navigation (Sidebar on Large, Horizontal Bar on Mobile) */}
//           <div className="mb-8 lg:mb-0 lg:w-72 lg:self-start lg:sticky lg:top-10 z-10">
//               <div className="bg-white shadow-lg rounded-xl p-3 overflow-x-auto custom-scroll"> {/* Horizontal scroll for mobile */}
//                   <nav className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2"> {/* Switch from space-x-2 to space-y-2 on large screens */}
//                       {tabs.map((tab) => {
//                       const isActive = activeTab === tab;
//                       const tabColor = resources[tab].color;

//                       return (
//                           <motion.button // Changed to motion.button
//                           key={tab}
//                           onClick={() => setActiveTab(tab)}
//                           // Animation for when the button becomes active
//                           initial={{ scale: 1 }}
//                           animate={isActive ? { scale: 1.02 } : { scale: 1 }}
//                           transition={{ type: "spring", stiffness: 400, damping: 20 }}
//                           // Animation for interaction
//                           whileHover={{ scale: 1.05 }}
//                           whileTap={{ scale: 0.98 }}
//                           className={`
//                               flex-shrink-0 lg:w-full pl-6 pr-4 py-3 rounded-lg transition-all duration-300 text-left // flex-shrink-0 for mobile scroll, w-full for desktop
//                               ${isActive
//                               ? 'text-white shadow-xl'
//                               : 'text-gray-700 hover:bg-gray-100'
//                               }
//                           `}
//                           style={{
//                               backgroundColor: isActive ? tabColor : 'transparent',
//                               boxShadow: isActive ? `0 4px 15px rgba(0, 0, 0, 0.2)` : 'none'
//                           }}
//                           >
//                               <span className="font-extrabold text-sm block">
//                                   {resources[tab].title}
//                               </span>
//                               <span className={`text-xs block ${isActive ? 'text-gray-100' : 'text-gray-500'}`}>
//                                   {resources[tab].short_description}
//                               </span>
//                           </motion.button>
//                       );
//                       })}
//                   </nav>
//               </div>
//           </div>

//           {/* Content Area */}
//           <div className="lg:flex-1">
//               <div className="p-4 sm:p-6 rounded-xl shadow-inner border border-gray-200 w-full" style={{ backgroundColor: colors.backgroundLight }}>
//                   <ContentRenderer tabKey={activeTab} />
//               </div>
//           </div>

//       </div>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Book, Youtube, Globe, Cpu, Zap, Beaker, Terminal, ShieldHalf, Target,
//   BookOpen, Server, Layers, Code, Scroll, FileText, Bug, Brackets,
//   Atom, ArrowRight, Feather, Award, Bomb, MonitorDot
// } from "lucide-react";

// // --- CONSTANTS ---
// // Specific Image URLs provided by the user
// const NETWORKING_IMAGE_1 = "https://img.freepik.com/free-vector/data-center-isometric-flowchart_1284-17130.jpg?semt=ais_hybrid&w=740&q=80";
// const NETWORKING_IMAGE_2 = "https://media.geeksforgeeks.org/wp-content/uploads/20230406115609/freepik.jpg";

// // Category-specific placeholder/default images
// const SECURITY_IMAGE = "https://img.freepik.com/free-vector/hacker-with-laptop-cyber-attack_1284-19253.jpg?w=740&q=80";
// const OSPROTOCOL_IMAGE = "https://img.freepik.com/free-vector/gradient-os-background_23-2150117094.jpg?w=740&q=80";
// const WEBDEV_IMAGE = "https://img.freepik.com/free-vector/web-development-programmer-engineering-coding-website-augmented-reality-interface-screens-developer-project-engineer-programming-software-computer-interaction-se_107791-1801.jpg?w=740&q=80";
// const CYBERTOOLS_IMAGE = "https://img.freepik.com/free-vector/blue-futuristic-abstract-data-analysis-background_52683-58535.jpg?w=740&q=80";

// // Component to inject custom scrollbar styles for WebKit browsers
// // This addresses the issue where the scrollbar is hidden by default in systems like macOS.
// const ScrollbarStyles = ({ color }) => (
//     // Note: We use <style jsx="true"> here to keep the styles scoped cleanly within the component
//     // and rely on the execution environment to handle the raw style injection.
//     <style>{`
//         .custom-scroll::-webkit-scrollbar {
//             height: 8px; /* Height for horizontal scrollbar */
//             width: 8px; /* Width for vertical scrollbar (not used here, but good practice) */
//         }
//         .custom-scroll::-webkit-scrollbar-track {
//             background: #f1f1f1;
//             border-radius: 10px;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb {
//             background: ${color};
//             border-radius: 10px;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb:hover {
//             background: #555;
//         }
//     `}</style>
// );


// // The main component, renamed to App for the single-file mandate
// export default function App() {
//   // --- Styling and Color Definitions based on user's palette ---
//   const colors = {
//     // Core Domain Colors
//     networking: '#3d37cb',      // Minsk 700 (Used for Networking)
//     protocols: '#23a646',       // Minsk 900 (Used for OS/Protocols)
//     security: '#b06c52',        // Siren 500 (Used for Cyber Security)
//     webdev: '#da7f26',          // Shakespeare 500 (Used for WebDev)
//     
//     // Accent/Tool Colors
//     highlightYellow: '#fcb000', // My Sin 500 (Used for yellow accents)
//     highlightOrange: '#00b4e4', // Fiery Orange 500 (Used for Cyber Tools)
//     
//     // Background & Grays
//     backgroundLight: '#e0e8ff', // Minsk 100
//     // If we wanted to use the other color, e.g., for an alternative background:
//     // secondaryAccent: '#c48168', // Japonica 500
//   };

//   // --- Consolidated Resource Data (Updated icon sizes to w-10 h-10) ---

//   const resources = {
//     Networking: {
//       title: "Networking & Infrastructure",
//       short_description: "Protocols, routing, and system architecture.", 
//       description: "Protocols, Architecture, and Practical Skills: Your guide to mastering the network layer.",
//       color: colors.networking, // Updated reference
//       data: [
//         {
//           title: "Computer Networking Full Course – 6 Hours",
//           CARD_IMAGE_URL:"https://img.freepik.com/free-vector/data-center-isometric-flowchart_1284-17130.jpg?semt=ais_hybrid&w=740&q=80", // FIRST USER-SPECIFIED IMAGE
//           url: "https://www.youtube.com/watch?v=IPv6",
//           icon: <Youtube className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Comprehensive 6-hour introductory course.",
//           summary: "A complete beginner-friendly networking course covering all major fundamentals in 6 hours, perfect for a deep dive."
//         },
//         {
//           title: "OSI Model & TCP/IP Explained Easily",
//           CARD_IMAGE_URL: "https://www.network-supply.com/cdn/shop/articles/ChatGPT_Image_Sep_15_2025_11_29_37_AM.png?v=1757953612", // SECOND USER-SPECIFIED IMAGE
//           url: "https://www.youtube.com/watch?v=abcdef", 
//           icon: <Cpu className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Visual breakdown of the 7-layer model.",
//           summary: "Understand all 7 layers of the OSI model with visual examples and packet flow. Essential foundation."
//         },
//         {
//           title: "RFC Database (Internet Standards)",
//           CARD_IMAGE_URL: "https://community.sap.com/legacyfs/online/storage/blog_attachments/2013/07/sap_provided_246946.gif", // Defaulting back to the general networking image
//           url: "https://www.rfc-editor.org/",
//           icon: <Terminal className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "The authoritative source for protocol specifications.",
//           summary: "The authoritative source for internet protocol specifications (TCP, IP, HTTP, etc.)."
//         },
//         {
//           title: "Cisco Networking Docs (CCNA/CCNP)",
//           CARD_IMAGE_URL: NETWORKING_IMAGE_1,
//           url: "https://www.cisco.com/c/en/us/solutions/index.html",
//           icon: <Globe className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Official documentation for routers and switches.",
//           summary: "Official Cisco documentation for routers, switches, protocols, and troubleshooting. Crucial for certification."
//         },
//         {
//           title: "Wireshark Network Analyzer",
//           CARD_IMAGE_URL: NETWORKING_IMAGE_1,
//           url: "https://www.wireshark.org/",
//           icon: <Zap className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Tool for deep packet inspection and analysis.",
//           summary: "The world's foremost network protocol analyzer. Essential for deep packet inspection."
//         },
//         {
//           title: "Cisco Packet Tracer (Download)",
//           CARD_IMAGE_URL: NETWORKING_IMAGE_1,
//           url: "https://www.netacad.com/courses/packet-tracer",
//           icon: <Beaker className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Virtual lab for practicing network configuration.",
//           summary: "Official simulation tool for practicing router and switch configuration in a virtual lab environment."
//         },
//       ]
//     },
//     CyberSecurity: {
//       title: "Cyber Security Fundamentals",
//       short_description: "Defense, ethical hacking, and vulnerability management.", 
//       description: "Ethical hacking, defense techniques, vulnerability management, and professional certifications.",
//       color: colors.security, // Updated reference
//       data: [
//         {
//           title: "Ethical Hacking Full Course",
//           CARD_IMAGE_URL: "https://img.freepik.com/free-vector/data-center-isometric-flowchart_1284-17130.jpg?semt=ais_hybrid&w=740&q=80", // CATEGORY IMAGE
//           url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE",
//           icon: <ShieldHalf className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Covers exploitation, defense, and post-exploitation.",
//           summary: "A comprehensive course covering reconnaissance, exploitation, post-exploitation, and defense."
//         },
//         {
//           title: "Nmap Tutorial for Beginners",
//           CARD_IMAGE_URL: SECURITY_IMAGE, // CATEGORY IMAGE
//           url: "https://www.youtube.com/watch?v=V7EBZtO2hU0",
//           icon: <Target className="w-10 h-10" style={{ color: colors.highlightOrange }} />,
//           description: "Introduction to network discovery and auditing.",
//           summary: "Learn network discovery and security auditing with the industry-standard Nmap tool."
//         },
//         {
//           title: "Kali Linux Docs",
//           CARD_IMAGE_URL: SECURITY_IMAGE, // CATEGORY IMAGE
//           url: "https://www.kali.org/docs/",
//           icon: <Terminal className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Official documentation for the pentesting distribution.",
//           summary: "The official documentation for the penetration testing distribution, Kali Linux."
//         },
//         {
//           title: "OWASP Official Guides",
//           CARD_IMAGE_URL: SECURITY_IMAGE, // CATEGORY IMAGE
//           url: "https://owasp.org/",
//           icon: <BookOpen className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Standards for secure software development.",
//           summary: "The Open Web Application Security Project's guides for secure software development and threat modeling."
//         },
//         {
//           title: "Security+ Certification Prep",
//           CARD_IMAGE_URL: SECURITY_IMAGE, // CATEGORY IMAGE
//           icon: <Award className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Resources for the CompTIA Security+ exam.",
//           url: "https://www.comptia.org/certifications/security",
//           summary: "Official objectives and resources for the CompTIA Security+ exam."
//         },
//         {
//           title: "Metasploit Framework Guide",
//           CARD_IMAGE_URL: SECURITY_IMAGE, // CATEGORY IMAGE
//           icon: <Bomb className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Guide to the popular exploitation framework.",
//           url: "https://docs.metasploit.com/docs/using-metasploit/basic/using-metasploit.html",
//           summary: "Learn how to use the world's most popular penetration testing framework."
//         },
//       ]
//     },
//     OSProtocols: {
//       title: "Operating Systems & Core Protocols",
//       short_description: "Linux, Windows, kernel, and communication standards.", 
//       description: "Deep dives into OS structure, kernel operations, and fundamental internet communication standards.",
//       color: colors.protocols, // Updated reference
//       data: [
//         {
//           title: "Operating Systems Full Course",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE, // CATEGORY IMAGE
//           url: "https://www.youtube.com/watch?v=RozoeWzT7IM",
//           icon: <Server className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Covers process and memory management.",
//           summary: "Covers process management, memory management, file systems, and concurrency."
//         },
//         {
//           title: "TCP/IP Explained",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE, // CATEGORY IMAGE
//           url: "https://www.youtube.com/watch?v=PpsEaqJV_A0",
//           icon: <Layers className="w-10 h-10" style={{ color: colors.highlightOrange }} />,
//           description: "Visual guide to the core internet stack.",
//           summary: "A visual explanation of the Transmission Control Protocol and Internet Protocol stack."
//         },
//         {
//           title: "Linux Kernel Docs",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE, // CATEGORY IMAGE
//           url: "https://www.kernel.org/doc/",
//           icon: <Code className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Official documentation for kernel development.",
//           summary: "The official documentation for developers and administrators working with the Linux kernel."
//         },
//         {
//           title: "IETF Protocol Docs (RFCs)",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE, // CATEGORY IMAGE
//           url: "https://www.rfc-editor.org/",
//           icon: <Scroll className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Database of Internet Engineering Task Force standards.",
//           summary: "Browse the Request for Comments database, the backbone of internet standards."
//         },
//         {
//           title: "Windows Administration Guide",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE, // CATEGORY IMAGE
//           icon: <MonitorDot className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Official resources for Windows Server management.",
//           url: "https://learn.microsoft.com/en-us/windows-server/administration/get-started-with-windows-server",
//           summary: "Microsoft's official resources for managing Windows Server and desktop environments."
//         },
//         {
//           title: "Shell Scripting Tutorial",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE, // CATEGORY IMAGE
//           icon: <FileText className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Learn to automate tasks in Linux/Unix.",
//           url: "https://www.shellscript.sh/",
//           summary: "Learn the basics of automating tasks in Linux and Unix environments using Bash."
//         },
//       ]
//     },
//     WebDev: {
//       title: "Web Development",
//       short_description: "Front-end, back-end, React, Next.js, and CSS frameworks.", 
//       description: "Front-end frameworks, core languages (HTML/CSS/JS), and modern development tooling.",
//       color: colors.webdev, // Updated reference
//       data: [
//         {
//           title: "HTML–CSS–JS Full Course",
//           CARD_IMAGE_URL: WEBDEV_IMAGE, // CATEGORY IMAGE
//           url: "https://www.youtube.com/watch?v=3PHXvlpOkf4",
//           icon: <Brackets className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Covers the fundamental building blocks of the web.",
//           summary: "A fundamental course covering the building blocks of any modern website."
//         },
//         {
//           title: "React Full Course",
//           CARD_IMAGE_URL: WEBDEV_IMAGE, // CATEGORY IMAGE
//           url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
//           icon: <Atom className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Master component architecture and state management.",
//           summary: "Master component-based architecture and state management with React hooks."
//         },
//         {
//           title: "MDN Web Docs",
//           CARD_IMAGE_URL: WEBDEV_IMAGE, // CATEGORY IMAGE
//           url: "https://developer.mozilla.org/en-US/",
//           icon: <Globe className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "The definitive source for web standards and APIs.",
//           summary: "The definitive source for browser compatibility and specifications for web standards."
//         },
//         {
//           title: "React Official Docs",
//           CARD_IMAGE_URL: WEBDEV_IMAGE, // CATEGORY IMAGE
//           url: "https://react.dev/",
//           icon: <Zap className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Official guide for modern React development.",
//           summary: "Official guide for modern React development."
//         },
//         {
//           title: "Next.js Official Docs",
//           CARD_IMAGE_URL: WEBDEV_IMAGE, // CATEGORY IMAGE
//           icon: <ArrowRight className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Leading framework for full-stack React applications.",
//           url: "https://nextjs.org/docs",
//           summary: "Learn the leading framework for building full-stack, production-ready React applications."
//         },
//         {
//           title: "Tailwind CSS Docs",
//           CARD_IMAGE_URL: WEBDEV_IMAGE, // CATEGORY IMAGE
//           icon: <Feather className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Utility-first CSS framework documentation.",
//           url: "https://tailwindcss.com/docs",
//           summary: "Master utility-first CSS for quickly building responsive and aesthetically pleasing interfaces."
//         },
//       ]
//     },
//     CyberTools: {
//       title: "Cyber Security Tools",
//       short_description: "Hands-on guides for Nmap, Wireshark, Burp Suite, and more.", 
//       description: "Hands-on guides and documentation for essential penetration testing and analysis tools.",
//       color: colors.highlightOrange, // Updated reference
//       data: [
//         {
//           title: "Nmap Full Course",
//           CARD_IMAGE_URL: CYBERTOOLS_IMAGE, // CATEGORY IMAGE
//           url: "https://www.youtube.com/watch?v=V7EBZtO2hU0",
//           icon: <Target className="w-10 h-10" style={{ color: colors.highlightOrange }} />,
//           description: "Deep dive into scanning and scripting techniques.",
//           summary: "A deep dive into Nmap scripting, scanning techniques, and output analysis."
//         },
//         {
//           title: "Burp Suite Tutorial",
//           CARD_IMAGE_URL: CYBERTOOLS_IMAGE, // CATEGORY IMAGE
//           url: "https://www.youtube.com/watch?v=8zG7a0x0I9Y",
//           icon: <Bug className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Learn web traffic interception and modification.",
//           summary: "Learn to intercept, analyze, and modify HTTP requests using the Burp Suite proxy tool."
//         },
//         {
//           title: "Nmap Official Docs",
//           CARD_IMAGE_URL: CYBERTOOLS_IMAGE, // CATEGORY IMAGE
//           url: "https://nmap.org/book/man.html",
//           icon: <Terminal className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Detailed command usage and options manual.",
//           summary: "The official manual pages providing detailed command usage and options for Nmap."
//         },
//         {
//           title: "Burp Suite Official Docs",
//           CARD_IMAGE_URL: CYBERTOOLS_IMAGE, // CATEGORY IMAGE
//           url: "https://portswigger.net/burp/documentation",
//           icon: <BookOpen className="w-10 h-10" style={{ color: colors.highlightYellow }} />,
//           description: "Complete documentation for the Burp Suite platform.",
//           summary: "PortSwigger's complete documentation for using all features of the Burp Suite platform."
//         },
//       ]
//     }
//   };

//   const tabs = Object.keys(resources);
//   const [activeTab, setActiveTab] = useState(tabs[0]);

//   // --- Reusable Card Component (UPDATED FOR 70/30 SPLIT) ---
//   const ResourceCard = ({ item, index, delayOffset, sectionColor }) => {
//     
//     // Create a smaller version of the icon for the 30% area
//     // This allows us to resize the icon without changing the original data structure
//     const smallIcon = React.cloneElement(item.icon, { 
//         className: "w-6 h-6" // Smaller size for the icon within the badge
//     });
//     
//     return (
//       <motion.a
//         href={item.url}
//         target="_blank"
//         rel="noopener noreferrer"
//         whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0, 0, 0, 0.2)" }}
//         whileTap={{ scale: 0.98 }}
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: index * 0.1 + delayOffset }}
//         // 1. Changed fixed height from h-[440px] to h-[360px] for medium size
//         className="bg-white rounded-xl overflow-hidden shadow-xl transition duration-300 block border-t-4 border-b-4 border-opacity-70 border-gray-200 hover:border-opacity-100 h-[360px] flex flex-col"
//         style={{
//           borderTopColor: sectionColor,
//           borderBottomColor: sectionColor,
//         }}
//       >
//         {/* Image Section - Set to 70% height */}
//         <div className="h-[70%] w-full overflow-hidden">
//           <img
//             // Using the dynamically set image URL now
//             src={item.CARD_IMAGE_URL} 
//             alt={`Visual for ${item.title}`}
//             // Fallback for placeholder image (using a generic one since the custom one was removed)
//             onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x200/94A3B8/ffffff?text=Resource+Visual'; }}
//             className="w-full h-full object-cover"
//           />
//         </div>
//         
//         {/* Content Section - Set to 30% height, reduced padding and font sizes */}
//         <div className="px-4 py-3 h-[30%] flex flex-col justify-start overflow-hidden">
//           
//           {/* Icon and Text Group (Horizontal layout to save vertical space) */}
//           <div className="flex items-start mb-1 flex-shrink-0">
//             {/* Icon Badge - Removed all custom background/shadow/border styles */}
//             <div 
//                 className="p-1.5 rounded-full inline-block flex-shrink-0" 
//             >
//                 {smallIcon}
//             </div>
//             
//             {/* Title and Description */}
//             <div className="ml-3 min-w-0">
//                 {/* Title (Reduced font size, added truncate) - ADDED mb-1 HERE */}
//                 <h3 className="font-extrabold text-base leading-snug text-gray-900 truncate mb-1">
//                     {item.title}
//                 </h3>
//                 
//                 {/* Description (Reduced font size) */}
//                 <p className="text-xs font-semibold" style={{ color: sectionColor }}>
//                     {item.description}
//                 </p>
//             </div>
//           </div>

//           {/* Note: The detailed 'summary' has been removed to ensure the title and description fit within the 30% height constraint. */}
//         </div>
//       </motion.a>
//     );
//   };

//   // --- Content Renderer based on Active Tab (MODIFIED FOR SEPARATION) ---
//   const ContentRenderer = ({ tabKey }) => {
//     const section = resources[tabKey];

//     if (!section) return <p className="text-gray-500">Content not found.</p>;

//     // 1. Separate items based on URL content
//     const youtubeVideos = section.data.filter(item => item.url.includes('youtube.com'));
//     const otherResources = section.data.filter(item => !item.url.includes('youtube.com'));

//     return (
//       <motion.div
//         key={tabKey}
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         exit={{ opacity: 0, x: -20 }}
//         transition={{ duration: 0.3 }}
//       >
//         <header className="mb-8">
//           <h2 className={`text-4xl font-black mb-2`} style={{ color: section.color }}>
//             {section.title}
//             

// [Image of ${tabKey} related illustration]

//           </h2>
//           <p className="text-gray-600 text-lg">{section.description}</p>
//         </header>

//         {/* --- 1. Official Documentation & Tools Section --- */}
//         {otherResources.length > 0 && (
//           <div className="mb-12">
//             <h3 className="text-2xl font-bold mb-5 flex items-center text-gray-800">
//               <BookOpen className="w-6 h-6 mr-2" style={{ color: section.color }} />
//               Official Documentation & Tools
//             </h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {otherResources.map((item, index) => (
//                 <ResourceCard
//                   key={item.title} // Use title as key since it's unique per section
//                   item={item}
//                   index={index}
//                   delayOffset={0.05}
//                   sectionColor={section.color}
//                 />
//               ))}
//             </div>
//           </div>
//         )}

//         {/* --- 2. Video Tutorials Section --- */}
//         {youtubeVideos.length > 0 && (
//           <div>
//             <h3 className="text-2xl font-bold mb-5 flex items-center text-gray-800">
//               <Youtube className="w-6 h-6 mr-2" style={{ color: section.color }} />
//               Video Tutorials
//             </h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {youtubeVideos.map((item, index) => (
//                 <ResourceCard
//                   key={item.title} // Use title as key since it's unique per section
//                   item={item}
//                   index={index}
//                   delayOffset={0.05}
//                   sectionColor={section.color}
//                 />
//               ))}
//             </div>
//           </div>
//         )}

//         {otherResources.length === 0 && youtubeVideos.length === 0 && (
//             <p className="text-gray-500 italic">No resources available for this section.</p>
//         )}
//       </motion.div>
//     );
//   };

//   // --- Main App Component Structure ---
//   return (
//     <div className="p-4 sm:p-10 min-h-screen font-inter bg-white">
//       
//       {/* Inject custom scrollbar styles for the navigation wrapper */}
//       <ScrollbarStyles color={colors.protocols} /> 
//       
//       {/* Header - Now stretches full width */}
//       <header className="text-center mb-12 py-8 bg-white rounded-xl shadow-md border-b-4 border-gray-100">
//         {/* Internal container to keep text centered and readable */}
//         <div className="max-w-7xl mx-auto px-4 sm:px-0">
//           <h1 className="text-5xl font-black tracking-tight mb-3" style={{ color: colors.protocols }}> {/* Using deep blue for header text */}
//             Unified Computer Science Learning Hub
//           </h1>
//           <p className="text-xl text-gray-600 font-light">
//             Your single access point for top resources across critical technology domains.
//           </p>
//         </div>
//       </header>

//       {/* New Main Content Flex Container (Sidebar on large screens + Content) - Stretches full width */}
//       <div className="flex flex-col lg:flex-row lg:space-x-8">

//           {/* Navigation (Sidebar on Large, Horizontal Bar on Mobile) */}
//           <div className="mb-8 lg:mb-0 lg:w-72 lg:self-start lg:sticky lg:top-10 z-10">
//               <div className="bg-white shadow-lg rounded-xl p-3 overflow-x-auto custom-scroll"> {/* Horizontal scroll for mobile */}
//                   <nav className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2"> {/* Switch from space-x-2 to space-y-2 on large screens */}
//                       {tabs.map((tab) => {
//                       const isActive = activeTab === tab;
//                       const tabColor = resources[tab].color;

//                       return (
//                           <motion.button // Changed to motion.button
//                           key={tab}
//                           onClick={() => setActiveTab(tab)}
//                           // Animation for when the button becomes active
//                           initial={{ scale: 1 }}
//                           animate={isActive ? { scale: 1.02 } : { scale: 1 }}
//                           transition={{ type: "spring", stiffness: 400, damping: 20 }}
//                           // Animation for interaction
//                           whileHover={{ scale: 1.05 }}
//                           whileTap={{ scale: 0.98 }}
//                           className={`
//                               flex-shrink-0 lg:w-full pl-6 pr-4 py-3 rounded-lg transition-all duration-300 text-left // flex-shrink-0 for mobile scroll, w-full for desktop
//                               ${isActive
//                               ? 'text-white shadow-xl'
//                               : 'text-gray-700 hover:bg-gray-100'
//                               }
//                           `}
//                           style={{
//                               backgroundColor: isActive ? tabColor : 'transparent',
//                               boxShadow: isActive ? `0 4px 15px rgba(0, 0, 0, 0.2)` : 'none'
//                           }}
//                           >
//                               <span className="font-extrabold text-sm block">
//                                   {resources[tab].title}
//                               </span>
//                               <span className={`text-xs block ${isActive ? 'text-gray-100' : 'text-gray-500'}`}>
//                                   {resources[tab].short_description}
//                               </span>
//                           </motion.button>
//                       );
//                       })}
//                   </nav>
//               </div>
//           </div>

//           {/* Content Area */}
//           <div className="lg:flex-1">
//               <div className="p-4 sm:p-6 rounded-xl shadow-inner border border-gray-200 w-full" style={{ backgroundColor: colors.backgroundLight }}>
//                   <ContentRenderer tabKey={activeTab} />
//               </div>
//           </div>

//       </div>
//     </div>
//   );
// }






// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   Book, Youtube, Globe, Cpu, Zap, Beaker, Terminal, ShieldHalf, Target,
//   BookOpen, Server, Layers, Code, Scroll, FileText, Bug, Brackets,
//   Atom, ArrowRight, Feather, Award, Bomb, MonitorDot
// } from "lucide-react";

// // --- CONSTANTS ---
// // Specific Image URLs provided by the user (retained)
// const NETWORKING_IMAGE_1 = "https://img.freepik.com/free-vector/data-center-isometric-flowchart_1284-17130.jpg?semt=ais_hybrid&w=740&q=80";
// const NETWORKING_IMAGE_2 = "https://media.geeksforgeeks.org/wp-content/uploads/20230406115609/freepik.jpg";

// // Category-specific placeholder/default images (retained)
// const SECURITY_IMAGE = "https://img.freepik.com/free-vector/hacker-with-laptop-cyber-attack_1284-19253.jpg?w=740&q=80";
// const OSPROTOCOL_IMAGE = "https://img.freepik.com/free-vector/gradient-os-background_23-2150117094.jpg?w=740&q=80";
// const WEBDEV_IMAGE = "https://img.freepik.com/free-vector/web-development-programmer-engineering-coding-website-augmented-reality-interface-screens-developer-project-engineer-programming-software-computer-interaction-se_107791-1801.jpg?w=740&q=80";
// const CYBERTOOLS_IMAGE = "https://img.freepik.com/free-vector/blue-futuristic-abstract-data-analysis-background_52683-58535.jpg?w=740&q=80";

// // Component to inject custom scrollbar styles for WebKit browsers
// const ScrollbarStyles = ({ thumbColor, trackColor }) => (
//     <style>{`
//         .custom-scroll::-webkit-scrollbar {
//             height: 8px; /* Height for horizontal scrollbar */
//             width: 8px; /* Width for vertical scrollbar (not used here, but good practice) */
//         }
//         .custom-scroll::-webkit-scrollbar-track {
//             background: ${trackColor};
//             border-radius: 10px;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb {
//             background: ${thumbColor};
//             border-radius: 10px;
//         }
//         .custom-scroll::-webkit-scrollbar-thumb:hover {
//             background: #555;
//         }
//     `}</style>
// );


// // The main component, renamed to App for the single-file mandate
// export default function App() {
//   // --- Styling and Color Definitions based on modern dark palette ---
//   const colors = {
//     // Domain/Accent Colors (Vibrant for dark theme)
//     networking: '#00B4E4',    // Bright Cyan
//     protocols: '#23A646',     // Vibrant Green
//     security: '#EF4444',      // Strong Red/Danger
//     webdev: '#F59E0B',        // Vibrant Amber
//     cyberTools: '#C084FC',    // Bright Purple

//     // Dark Mode Palette
//     backgroundDark: '#0A122A', // Deep Navy Background (Main page BG)
//     contentBg: '#1C2541',      // Medium Dark Content Area (Right panel BG)
//     navBg: '#121A30',          // Darker Nav/Sidebar (Left panel BG)
//     cardBg: '#2A3450',         // Slightly Lighter Card/Element Background
//     textLight: '#F0F4F8',      // Primary Text Color
//     textMuted: '#A0AEC0',      // Muted Text Color
//   };

//   // --- Consolidated Resource Data ---
//   const resources = {
//     Networking: {
//       title: "Networking & Infrastructure",
//       short_description: "Protocols, routing, and system architecture.", 
//       description: "Protocols, Architecture, and Practical Skills: Your guide to mastering the network layer.",
//       color: colors.networking,
//       data: [
//         {
//           title: "Computer Networking Full Course – 6 Hours",
//           CARD_IMAGE_URL: NETWORKING_IMAGE_1, // FIRST USER-SPECIFIED IMAGE
//           url: "https://www.youtube.com/watch?v=IPv6",
//           icon: <Youtube className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Comprehensive 6-hour introductory course.",
//         },
//         {
//           title: "OSI Model & TCP/IP Explained Easily",
//           CARD_IMAGE_URL: NETWORKING_IMAGE_2, // SECOND USER-SPECIFIED IMAGE
//           url: "https://www.youtube.com/watch?v=abcdef", 
//           icon: <Cpu className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Visual breakdown of the 7-layer model.",
//         },
//         {
//           title: "RFC Database (Internet Standards)",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE, // Category Image fallback
//           url: "https://www.rfc-editor.org/",
//           icon: <Terminal className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "The authoritative source for protocol specifications.",
//         },
//         {
//           title: "Cisco Networking Docs (CCNA/CCNP)",
//           CARD_IMAGE_URL: NETWORKING_IMAGE_1,
//           url: "https://www.cisco.com/c/en/us/solutions/index.html",
//           icon: <Globe className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Official documentation for routers and switches.",
//         },
//         {
//           title: "Wireshark Network Analyzer",
//           CARD_IMAGE_URL: CYBERTOOLS_IMAGE,
//           url: "https://www.wireshark.org/",
//           icon: <Zap className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Tool for deep packet inspection and analysis.",
//         },
//         {
//           title: "Cisco Packet Tracer (Download)",
//           CARD_IMAGE_URL: NETWORKING_IMAGE_1,
//           url: "https://www.netacad.com/courses/packet-tracer",
//           icon: <Beaker className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Virtual lab for practicing network configuration.",
//         },
//       ]
//     },
//     CyberSecurity: {
//       title: "Cyber Security Fundamentals",
//       short_description: "Defense, ethical hacking, and vulnerability management.", 
//       description: "Ethical hacking, defense techniques, vulnerability management, and professional certifications.",
//       color: colors.security,
//       data: [
//         {
//           title: "Ethical Hacking Full Course",
//           CARD_IMAGE_URL: SECURITY_IMAGE,
//           url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE",
//           icon: <ShieldHalf className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Covers exploitation, defense, and post-exploitation.",
//         },
//         {
//           title: "Nmap Tutorial for Beginners",
//           CARD_IMAGE_URL: CYBERTOOLS_IMAGE,
//           url: "https://www.youtube.com/watch?v=V7EBZtO2hU0",
//           icon: <Target className="w-10 h-10" style={{ color: colors.cyberTools }} />,
//           description: "Introduction to network discovery and auditing.",
//         },
//         {
//           title: "Kali Linux Docs",
//           CARD_IMAGE_URL: SECURITY_IMAGE,
//           url: "https://www.kali.org/docs/",
//           icon: <Terminal className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Official documentation for the pentesting distribution.",
//         },
//         {
//           title: "OWASP Official Guides",
//           CARD_IMAGE_URL: WEBDEV_IMAGE,
//           url: "https://owasp.org/",
//           icon: <BookOpen className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Standards for secure software development.",
//         },
//         {
//           title: "Security+ Certification Prep",
//           CARD_IMAGE_URL: SECURITY_IMAGE,
//           icon: <Award className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Resources for the CompTIA Security+ exam.",
//           url: "https://www.comptia.org/certifications/security",
//         },
//         {
//           title: "Metasploit Framework Guide",
//           CARD_IMAGE_URL: CYBERTOOLS_IMAGE,
//           icon: <Bomb className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Guide to the popular exploitation framework.",
//           url: "https://docs.metasploit.com/docs/using-metasploit/basic/using-metasploit.html",
//         },
//       ]
//     },
//     OSProtocols: {
//       title: "Operating Systems & Core Protocols",
//       short_description: "Linux, Windows, kernel, and communication standards.", 
//       description: "Deep dives into OS structure, kernel operations, and fundamental internet communication standards.",
//       color: colors.protocols,
//       data: [
//         {
//           title: "Operating Systems Full Course",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE,
//           url: "https://www.youtube.com/watch?v=RozoeWzT7IM",
//           icon: <Server className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Covers process and memory management.",
//         },
//         {
//           title: "TCP/IP Explained",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE,
//           url: "https://www.youtube.com/watch?v=PpsEaqJV_A0",
//           icon: <Layers className="w-10 h-10" style={{ color: colors.cyberTools }} />,
//           description: "Visual guide to the core internet stack.",
//         },
//         {
//           title: "Linux Kernel Docs",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE,
//           url: "https://www.kernel.org/doc/",
//           icon: <Code className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Official documentation for kernel development.",
//         },
//         {
//           title: "IETF Protocol Docs (RFCs)",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE,
//           url: "https://www.rfc-editor.org/",
//           icon: <Scroll className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Database of Internet Engineering Task Force standards.",
//         },
//         {
//           title: "Windows Administration Guide",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE,
//           icon: <MonitorDot className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Official resources for Windows Server management.",
//           url: "https://learn.microsoft.com/en-us/windows-server/administration/get-started-with-windows-server",
//         },
//         {
//           title: "Shell Scripting Tutorial",
//           CARD_IMAGE_URL: OSPROTOCOL_IMAGE,
//           icon: <FileText className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Learn to automate tasks in Linux/Unix.",
//           url: "https://www.shellscript.sh/",
//         },
//       ]
//     },
//     WebDev: {
//       title: "Web Development",
//       short_description: "Front-end, back-end, React, Next.js, and CSS frameworks.", 
//       description: "Front-end frameworks, core languages (HTML/CSS/JS), and modern development tooling.",
//       color: colors.webdev,
//       data: [
//         {
//           title: "HTML–CSS–JS Full Course",
//           CARD_IMAGE_URL: WEBDEV_IMAGE,
//           url: "https://www.youtube.com/watch?v=3PHXvlpOkf4",
//           icon: <Brackets className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Covers the fundamental building blocks of the web.",
//         },
//         {
//           title: "React Full Course",
//           CARD_IMAGE_URL: WEBDEV_IMAGE,
//           url: "https://www.youtube.com/watch?v=bMknfKXIFA8",
//           icon: <Atom className="w-10 h-10" style={{ color: colors.networking }} />,
//           description: "Master component architecture and state management.",
//         },
//         {
//           title: "MDN Web Docs",
//           CARD_IMAGE_URL: WEBDEV_IMAGE,
//           url: "https://developer.mozilla.org/en-US/",
//           icon: <Globe className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "The definitive source for web standards and APIs.",
//         },
//         {
//           title: "React Official Docs",
//           CARD_IMAGE_URL: WEBDEV_IMAGE,
//           url: "https://react.dev/",
//           icon: <Zap className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Official guide for modern React development.",
//         },
//         {
//           title: "Next.js Official Docs",
//           CARD_IMAGE_URL: WEBDEV_IMAGE,
//           icon: <ArrowRight className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Leading framework for full-stack React applications.",
//           url: "https://nextjs.org/docs",
//         },
//         {
//           title: "Tailwind CSS Docs",
//           CARD_IMAGE_URL: WEBDEV_IMAGE,
//           icon: <Feather className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Utility-first CSS framework documentation.",
//           url: "https://tailwindcss.com/docs",
//         },
//       ]
//     },
//     CyberTools: {
//       title: "Cyber Security Tools",
//       short_description: "Hands-on guides for Nmap, Wireshark, Burp Suite, and more.", 
//       description: "Hands-on guides and documentation for essential penetration testing and analysis tools.",
//       color: colors.cyberTools,
//       data: [
//         {
//           title: "Nmap Full Course",
//           CARD_IMAGE_URL: CYBERTOOLS_IMAGE,
//           url: "https://www.youtube.com/watch?v=V7EBZtO2hU0",
//           icon: <Target className="w-10 h-10" style={{ color: colors.cyberTools }} />,
//           description: "Deep dive into scanning and scripting techniques.",
//         },
//         {
//           title: "Burp Suite Tutorial",
//           CARD_IMAGE_URL: SECURITY_IMAGE,
//           url: "https://www.youtube.com/watch?v=8zG7a0x0I9Y",
//           icon: <Bug className="w-10 h-10" style={{ color: colors.security }} />,
//           description: "Learn web traffic interception and modification.",
//         },
//         {
//           title: "Nmap Official Docs",
//           CARD_IMAGE_URL: CYBERTOOLS_IMAGE,
//           url: "https://nmap.org/book/man.html",
//           icon: <Terminal className="w-10 h-10" style={{ color: colors.protocols }} />,
//           description: "Detailed command usage and options manual.",
//         },
//         {
//           title: "Burp Suite Official Docs",
//           CARD_IMAGE_URL: WEBDEV_IMAGE,
//           url: "https://portswigger.net/burp/documentation",
//           icon: <BookOpen className="w-10 h-10" style={{ color: colors.webdev }} />,
//           description: "Complete documentation for the Burp Suite platform.",
//         },
//       ]
//     }
//   };

//   const tabs = Object.keys(resources);
//   const [activeTab, setActiveTab] = useState(tabs[0]);

//   // --- Reusable Card Component ---
//   const ResourceCard = ({ item, index, delayOffset, sectionColor }) => {
    
//     // Create a smaller version of the icon for the 40% area
//     const smallIcon = React.cloneElement(item.icon, { 
//       className: "w-6 h-6" // Smaller size for the icon within the badge
//     });
    
//     return (
//       <motion.a
//         href={item.url}
//         target="_blank"
//         rel="noopener noreferrer"
//         // Updated hover for a subtle depth and glow effect on dark background
//         whileHover={{ scale: 1.03, boxShadow: `0 0 15px 0 ${sectionColor}44` }}
//         whileTap={{ scale: 0.98 }}
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5, delay: index * 0.1 + delayOffset }}
//         // Card style updated for dark theme and subtle border
//         className="rounded-xl overflow-hidden shadow-2xl transition duration-300 block border-b-2 border-opacity-70 h-[360px] flex flex-col"
//         style={{
//           backgroundColor: colors.cardBg, // Dark card background
//           borderBottomColor: sectionColor, // Accent color border
//         }}
//       >
//         {/* Image Section - Set to 60% height */}
//         <div className="h-[60%] w-full overflow-hidden">
//           <img
//             src={item.CARD_IMAGE_URL} 
//             alt={`Visual for ${item.title}`}
//             // Dark-mode compatible fallback placeholder
//             onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x200/1C2541/A0AEC0?text=VISUAL+ASSET'; }}
//             className="w-full h-full object-cover"
//           />
//         </div>
        
//         {/* Content Section - Set to 40% height (Flex-1) */}
//         <div className="px-4 py-3 flex-1 flex flex-col justify-start overflow-hidden">
          
//           <div className="flex items-start mb-1 flex-shrink-0">
//             {/* Icon Badge - Retained icon color, subtle contrast */}
//             <div className="p-1.5 rounded-full inline-block flex-shrink-0 bg-gray-700/30">
//               {smallIcon}
//             </div>
            
//             <div className="ml-3 min-w-0">
//               {/* Title - Light text color */}
//               <h3 className="font-bold text-base leading-snug truncate mb-1" style={{ color: colors.textLight }}>
//                 {item.title}
//               </h3>
              
//               {/* Description - Muted text color, accented by section color */}
//               <p className="text-xs font-semibold" style={{ color: sectionColor }}>
//                 {item.description}
//               </p>
//             </div>
//           </div>
//         </div>
//       </motion.a>
//     );
//   };

//   // --- Content Renderer based on Active Tab ---
//   const ContentRenderer = ({ tabKey }) => {
//     const section = resources[tabKey];

//     if (!section) return <p className="text-gray-400">Content not found.</p>;

//     // 1. Separate items based on URL content
//     const youtubeVideos = section.data.filter(item => item.url.includes('youtube.com'));
//     const otherResources = section.data.filter(item => !item.url.includes('youtube.com'));

//     return (
//       <motion.div
//         key={tabKey}
//         initial={{ opacity: 0, x: 20 }}
//         animate={{ opacity: 1, x: 0 }}
//         exit={{ opacity: 0, x: -20 }}
//         transition={{ duration: 0.3 }}
//       >
//         <header className="mb-8">
//           {/* Header text uses a gradient-like font style and light text */}
//           <h2 className={`text-4xl font-black mb-2`} style={{ color: section.color }}>
//             {section.title}
//           </h2>
//           <p className="text-xl font-light" style={{ color: colors.textMuted }}>{section.description}</p>
//         </header>

//         {/* --- 1. Official Documentation & Tools Section --- */}
//         {otherResources.length > 0 && (
//           <div className="mb-12">
//             <h3 className="text-2xl font-bold mb-5 flex items-center" style={{ color: colors.textLight }}>
//               <BookOpen className="w-6 h-6 mr-2" style={{ color: section.color }} />
//               Official Documentation & Tools
//             </h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {otherResources.map((item, index) => (
//                 <ResourceCard
//                   key={item.title}
//                   item={item}
//                   index={index}
//                   delayOffset={0.05}
//                   sectionColor={section.color}
//                 />
//               ))}
//             </div>
//           </div>
//         )}

//         {/* --- 2. Video Tutorials Section --- */}
//         {youtubeVideos.length > 0 && (
//           <div>
//             <h3 className="text-2xl font-bold mb-5 flex items-center" style={{ color: colors.textLight }}>
//               <Youtube className="w-6 h-6 mr-2" style={{ color: section.color }} />
//               Video Tutorials
//             </h3>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               {youtubeVideos.map((item, index) => (
//                 <ResourceCard
//                   key={item.title}
//                   item={item}
//                   index={index}
//                   delayOffset={0.05}
//                   sectionColor={section.color}
//                 />
//               ))}
//             </div>
//           </div>
//         )}

//         {otherResources.length === 0 && youtubeVideos.length === 0 && (
//             <p style={{ color: colors.textMuted }} className="italic">No resources available for this section.</p>
//         )}
//       </motion.div>
//     );
//   };

//   // --- Main App Component Structure ---
//   return (
//     <div className="p-4 sm:p-10 min-h-screen font-inter" style={{ backgroundColor: colors.backgroundDark }}>
      
//       {/* Inject custom scrollbar styles for the navigation wrapper, using dark theme colors */}
//       <ScrollbarStyles thumbColor={colors.cardBg} trackColor={colors.navBg} /> 
      
//       {/* Header - Uses a slight gradient/depth for a premium feel */}
//       <header className="text-center mb-12 py-8 rounded-xl shadow-xl border-b-2 border-gray-700/50" style={{ backgroundColor: colors.contentBg }}>
//         <div className="max-w-7xl mx-auto px-4 sm:px-0">
//           <h1 className="text-5xl font-black tracking-tight mb-3" style={{ color: colors.textLight }}>
//             Unified Computer Science Learning Hub
//           </h1>
//           <p className="text-xl font-light" style={{ color: colors.textMuted }}>
//             Your single access point for top resources across critical technology domains.
//           </p>
//         </div>
//       </header>

//       {/* Main Content Flex Container */}
//       <div className="flex flex-col lg:flex-row lg:space-x-8">

//           {/* Navigation (Sidebar) */}
//           <div className="mb-8 lg:mb-0 lg:w-72 lg:self-start lg:sticky lg:top-10 z-10">
//             <div className="shadow-2xl rounded-xl p-3 overflow-x-auto custom-scroll" style={{ backgroundColor: colors.navBg }}>
//               <nav className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-2">
//                 {tabs.map((tab) => {
//                   const isActive = activeTab === tab;
//                   const tabColor = resources[tab].color;

//                   return (
//                     <motion.button
//                       key={tab}
//                       onClick={() => setActiveTab(tab)}
//                       initial={{ scale: 1 }}
//                       animate={isActive ? { scale: 1.02 } : { scale: 1 }}
//                       transition={{ type: "spring", stiffness: 400, damping: 20 }}
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.98 }}
//                       className={`
//                           flex-shrink-0 lg:w-full pl-6 pr-4 py-3 rounded-lg transition-all duration-300 text-left
//                           ${isActive
//                             ? 'text-white font-extrabold shadow-lg'
//                             : 'hover:bg-gray-700/50'
//                           }
//                       `}
//                       style={{
//                         backgroundColor: isActive ? tabColor : 'transparent',
//                         color: isActive ? colors.textLight : colors.textMuted,
//                         boxShadow: isActive ? `0 4px 15px ${tabColor}55` : 'none'
//                       }}
//                     >
//                       <span className="font-extrabold text-sm block">
//                           {resources[tab].title}
//                       </span>
//                       <span className={`text-xs block`} style={{ color: isActive ? colors.textLight : colors.textMuted }}>
//                           {resources[tab].short_description}
//                       </span>
//                     </motion.button>
//                   );
//                 })}
//               </nav>
//             </div>
//           </div>

//           {/* Content Area */}
//           <div className="lg:flex-1">
//             <div className="p-4 sm:p-6 rounded-xl shadow-inner border border-gray-700/50 w-full" style={{ backgroundColor: colors.contentBg }}>
//               <ContentRenderer tabKey={activeTab} />
//             </div>
//           </div>

//       </div>
//     </div>
//   );
// }




import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Youtube,
  Globe,
  Cpu,
  ArrowRight,
  Target, 
  Users,  
  Zap,
  Quote,  
  DollarSign, 
  CheckCircle, 
  Star, 
} from "lucide-react";

// Updated data structure for Startup Modules
const resources = [
  {
    title: "Venture Strategy",
    icon: <BookOpen size={40} className="text-indigo-900 transition-colors" />,
    desc: "Build a defensible business model with long-term growth and competitive advantages.",
    link: "https://www.marketplace-simulation.com/compare-our-business-simulations/venture-strategy-bikes/",
  },
  {
    title: "Seed Funding Roadmap",
    icon: <Youtube size={40} className="text-red-700 transition-colors" />,
    desc: "Navigate investment rounds from angel to Series A. Pitch deck creation and investor relations.",
    link: "https://www.youtube.com/watch?v=8zHWKaiLo8U",
  },
  {
    title: "Product-Market Fit",
    icon: <Globe size={40} className="text-blue-700 transition-colors" />,
    desc: "Define your ideal customer profile and iterate your product for rapid adoption and loyalty.",
    link: "https://www.productplan.com/glossary/product-market-fit/",
  },
  {
    title: "Scale-up Operations",
    icon: <Cpu size={40} className="text-green-700 transition-colors" />,
    desc: "Implement efficient tools and processes to handle hyper-growth without breaking.",
    link: "https://growrk.com/blog/scalability-of-operations",
  },
];

// Data for features section - Focused on value proposition
const features = [
  {
    icon: <Target size={24} className="text-white" />,
    title: "Proven Strategy",
    desc: "Frameworks tested across dozens of successful exits and high-growth funding rounds.",
    // Using deep blue and dusty rose/pink approximation
    gradient: "from-indigo-900 to-amber-700", 
  },
  {
    icon: <Users size={24} className="text-white" />,
    title: "Elite Network Access",
    desc: "Connect instantly with our exclusive network of VCs, advisors, and fractional executives.",
    // Using bright yellow and deep blue approximation
    gradient: "from-yellow-500 to-indigo-900",
  },
  {
    icon: <Zap size={24} className="text-white" />,
    title: "Rapid Execution",
    desc: "Accelerated deployment models that cut crucial time-to-market by up to 40%.",
    // Using deep orange and bright pink approximation
    gradient: "from-red-600 to-pink-600",
  },
];

// Data for Impact Metrics Section
const impactMetrics = [
  {
    value: "$1.2B+",
    label: "Total Funding Secured",
    icon: <DollarSign size={32} className="text-indigo-900" />,
  },
  {
    value: "92%",
    label: "Seed/Series A Success Rate",
    icon: <CheckCircle size={32} className="text-green-600" />,
  },
  {
    value: "4.8 / 5",
    label: "Founder Satisfaction Rating",
    icon: <Star size={32} className="text-amber-500" />,
  },
];


// Array of Testimonial Data
const testimonials = [
  {
    quote: "Our runway tripled after implementing their growth strategy. They are indispensable for any founder looking to hit Series A targets.",
    name: "Marcus K.",
    title: "CEO of Synapse AI",
    initials: "MK",
  },
  {
    quote: "We secured our pre-seed funding 90 days ahead of schedule thanks to their pitch deck guidance and investor introductions.",
    name: "Alex Rodriguez",
    title: "Founder, Loop Dynamics",
    initials: "AR",
  },
  {
    quote: "This platform is essential. It provided the structure we needed to move past product development and truly focus on scaling profitably.",
    name: "Sarah Chen",
    title: "CTO, NextGen Solutions",
    initials: "SC",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

// Component for the Resource/Module Card
const ResourceCard = ({ item, index }) => (
  <motion.a
    key={index}
    href={item.link}
    target="_blank"
    rel="noopener noreferrer"
    variants={itemVariants}
    whileHover={{
      scale: 1.05,
      rotate: 0,
      // Shadow uses the new primary accent color
      boxShadow: `0 12px 40px -8px rgba(48, 48, 137, 0.4)`, 
      transition: { duration: 0.2 },
    }}
    className="p-6 rounded-2xl bg-white border-b-4 border-b-yellow-400 
                  hover:bg-gray-50 transition-all duration-300 group relative overflow-hidden flex flex-col justify-between cursor-pointer"
    style={{ transformOrigin: 'center center' }}
  >
    <div className="relative z-10 flex flex-col h-full">
      {/* Icon Container */}
      <div 
        className={`mb-4 p-3 rounded-xl self-start ring-2 ring-transparent transition-all duration-300 group-hover:bg-white`}
      >
        {item.icon}
      </div>

      {/* Title */}
      <h2 
        className="text-2xl font-bold mb-2 text-gray-800 transition-colors"
      >
        {item.title}
      </h2>

      <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-grow">
        {item.desc}
      </p>

      {/* Action Link */}
      <div className="mt-auto flex items-center gap-2 text-indigo-900 transition-all font-semibold text-sm border-b border-indigo-200 group-hover:border-indigo-900 self-start pb-0.5">
        <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
        Explore Module
      </div>
    </div>
  </motion.a>
);

// Component for the Feature Card
const FeatureCard = ({ feature, index }) => (
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.5, delay: index * 0.2 }}
    whileHover={{ 
      y: -5, // Lift effect
      boxShadow: `0 10px 30px -5px rgba(0, 0, 0, 0.1)`,
    }}
    className={`bg-white p-6 rounded-xl border border-gray-200 shadow-lg flex flex-col items-center text-center space-y-4 transition-all duration-300 ${index === 1 ? 'lg:mt-8' : ''}`}
  >
    {/* Colored Icon Circle with Gradient & Hover Glow */}
    <div className={`p-5 rounded-full bg-gradient-to-br ${feature.gradient} shadow-lg flex-shrink-0 relative transition-transform duration-300`}>
      {feature.icon}
      {/* Subtle Inner Glow */}
      <div className={`absolute inset-0 rounded-full opacity-30 ${feature.gradient} blur-sm`}></div>
    </div>
    
    <div>
      <h4 className="text-xl font-bold text-gray-800 mb-1">{feature.title}</h4>
      <p className="text-gray-500 text-sm">{feature.desc}</p>
    </div>
  </motion.div>
);


// Component for the Testimonial Section
// Component for the Testimonial Section (Auto-changes every 5 seconds)
const TestimonialSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Change quote every 5 seconds
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); 

    return () => clearInterval(interval);
  }, []);

  const currentQuote = testimonials[currentIndex];

  return (
    <div className="mt-24 mb-16 max-w-4xl mx-auto">
      <motion.div
        key={currentIndex} // ensures animation triggers every time quote changes
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 80 }}
        className="bg-amber-50 p-8 md:p-12 rounded-3xl border border-amber-300 relative overflow-hidden shadow-2xl shadow-amber-200"
      >
        <Quote size={80} className="absolute top-2 right-2 text-amber-200 opacity-80 rotate-180" />

        <div className="relative z-10">
          <div className="flex items-center mb-6">
            <Quote size={32} className="text-amber-700 mr-3" />
            <h3 className="text-2xl font-bold text-gray-700">Founder Success Story</h3>
          </div>

          <p className="text-gray-800 text-xl md:text-2xl italic font-serif leading-relaxed mb-6 border-l-4 border-amber-400 pl-4">
            "{currentQuote.quote}"
          </p>

          <div className="flex items-center text-gray-600 mt-6">
            <img
              src={`https://placehold.co/40x40/b55a1d/ffffff?text=${currentQuote.initials}`}
              alt={`${currentQuote.name} profile`}
              className="w-10 h-10 rounded-full mr-3 object-cover shadow-md"
            />
            <div>
              <p className="font-semibold text-gray-800">{currentQuote.name}</p>
              <p className="text-sm text-amber-700">{currentQuote.title}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};


// Component for the Impact Metrics Section
const ImpactSection = () => (
  <section className="py-20 lg:py-28 bg-white mb-24 rounded-3xl shadow-xl border border-gray-100">
    <div className="max-w-6xl mx-auto px-4 md:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-sm font-semibold text-indigo-700 uppercase tracking-widest mb-2">
          Trust & Proven Results
        </p>
        <h2 className="text-4xl font-extrabold mb-12 text-gray-800 tracking-tight">
          Our Impact & Trust Signals
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {impactMetrics.map((metric, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="flex flex-col items-center p-6 border-b-4 border-amber-400/50 rounded-lg"
          >
            <div className="mb-4 p-4 bg-indigo-50 rounded-full">{metric.icon}</div>
            <p className="text-5xl font-extrabold mb-1 text-transparent bg-clip-text bg-gradient-to-r from-indigo-900 to-blue-900">
              {metric.value}
            </p>
            <h4 className="text-lg font-semibold text-gray-700">{metric.label}</h4>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);


// Component for the Lead Capture Form (Refactored to allow scrolling)
const LeadCaptureForm = React.forwardRef((props, ref) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      // In a real application, you would send this data to a server
      console.log(`Submitting email for toolkit: ${email}`);
      setIsSubmitted(true);
    }
  };

  return (
    <div className="mt-16 mb-20" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="bg-indigo-900 text-white p-8 md:p-12 rounded-3xl max-w-5xl mx-auto shadow-2xl shadow-indigo-900/40"
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <h3 className="text-3xl md:text-4xl font-bold mb-3">
              Unlock Your Free Founder Toolkit
            </h3>
            <p className="text-indigo-200 text-lg">
              Enter your email below to get immediate, complimentary access to the pitch deck templates and financial models.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            {!isSubmitted ? (
              <form onSubmit={handleSignup} className="flex flex-col w-full max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-grow text-black bg-white p-4 rounded-xl outline-none border-2 border-transparent focus:border-amber-400 transition-colors mb-4 w-full"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 text-lg font-bold rounded-xl text-indigo-900 bg-amber-400 hover:bg-amber-300 transition-all duration-300 shadow-xl shadow-amber-400/30"
                >
                  Unlock Toolkit Now
                  <ArrowRight size={20} className="ml-2" />
                </button>
              </form>
            ) : (
              <div className="p-4 bg-green-500 rounded-xl flex items-center shadow-lg w-full max-w-md justify-center">
                <CheckCircle size={24} className="mr-3 text-white" />
                <p className="font-semibold text-white">Toolkit Sent! Check your inbox.</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
});



const Resource = () => {
  const formRef = useRef(null);

  const scrollToForm = () => {
    // The ref points to the outer div of LeadCaptureForm, scrolling to it smoothly
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans relative overflow-hidden">
      
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-0 w-80 h-80 md:w-[400px] md:h-[400px] bg-indigo-900/10 rounded-full opacity-30 blur-[150px] animate-pulse" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 md:w-[350px] md:h-[350px] bg-yellow-400/30 rounded-full opacity-30 blur-[150px] animate-pulse animation-delay-500" />
      
      <div className="container mx-auto py-16 px-4 md:px-8 relative z-10">

        {/* Hero Section - Now features a single primary CTA */}
        <motion.header
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 pt-8"
        >
          <h1 className="text-6xl md:text-8xl font-extrabold mb-4 tracking-tight leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-900 to-amber-700">
              The Founder's Free Toolkit
            </span>
          </h1>
          {/* Decorative Separator */}
          <div className="h-1 w-24 mx-auto bg-gradient-to-r from-yellow-500 to-indigo-900 rounded-full mb-8"></div>
          
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto mb-10 font-light">
            Stop guessing your strategy. Get instant access to the exact templates, models, and pitch frameworks that secured over $1.2 Billion in seed and Series A funding for our portfolio founders.
          </p>

          {/* NEW Primary CTA Button: Calls scrollToForm */}
          <motion.button
            onClick={scrollToForm}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5, type: "spring", stiffness: 100 }}
            className="inline-flex items-center justify-center w-85 sm:w-95 sm:text-xl
                                   px-10 py-4 text-base font-bold rounded-xl 
                                   text-indigo-900 bg-amber-400 
                                   hover:bg-amber-300 transition-all duration-300 
                                   shadow-2xl shadow-amber-400/40 transform hover:scale-[1.02]"
          >
            Get Instant Access to the Toolkit
            <ArrowRight size={24} className="ml-3" />
          </motion.button>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-3 text-sm text-gray-500 font-medium"
          >
            No credit card required.
          </motion.p>
          
        </motion.header>

        {/* SECTION 1: Key Features (The Foundation for Scale) */}
        <section className="mb-24 lg:mb-36 pt-16">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            
            {/* Left Column: Title and Summary */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 text-center lg:text-left p-4 lg:p-0"
            >
              {/* Added Subtitle */}
              <p className="text-sm font-semibold text-amber-700 uppercase tracking-widest mb-2">
                Our Differentiators
              </p>
              <h2 className="text-4xl font-extrabold mb-4 text-gray-800 tracking-tight">
                The Foundation for Scale
              </h2>
              <p className="text-gray-500 text-lg">
                We bridge the gap between strategy and execution, providing founders with the immediate competitive edge they need to secure funding and dominate their market.
              </p>
            </motion.div>

            {/* Right Column: Feature Cards (Staggered Grid) */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <FeatureCard key={index} feature={feature} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Resource Grid (Main Content: Modules) */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8 mb-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {resources.map((item, index) => (
            <ResourceCard key={index} item={item} index={index} />
          ))}
        </motion.div>
        
        {/* Testimonial Section (Social Proof) */}
        <TestimonialSection />

        {/* SECTION: Impact Metrics */}
        <ImpactSection />

        {/* Lead Capture Form - Primary Conversion Element (Refactored) 
            *** MODIFIED: Changed prop from formRef={formRef} to ref={formRef} ***
        */}
        <LeadCaptureForm ref={formRef} />
      </div>
      
      {/* Utility Styles for Tailwind Animation Delay (since we can't configure it) */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.1; } /* Reduced opacity for a lighter effect */
          50% { opacity: 0.3; }
        }
        .animate-pulse {
          animation: pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        .animation-delay-500 {
          animation-delay: 0.5s;
        }
      `}</style>
    </div>
  );
};

export default Resource;