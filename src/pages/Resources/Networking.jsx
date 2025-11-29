import React from "react";
import { motion } from "framer-motion";
import { Book, Youtube, Globe, Cpu, Zap, Beaker, Terminal } from "lucide-react";

// The main component, renamed to App for the single-file mandate
export default function App() {
  
  // Custom Color Mapping (using the user's defined palette)
  const colors = {
    minsk900: '#303089', // Primary Blue/Purple (Minsk)
    minsk700: '#3d37cb',
    minsk500: '#626af2',
    minsk400: '#808ff9',
    minsk100: '#e0e8ff',
    siren900: '#8a0040', // Deep Pink/Maroon (Siren)
    siren500: '#ff23a7',
    shakespeare500: '#00b4e4', // Cyan (Shakespeare)
    shakespeare400: '#2cd7ff',
    shakespeare600: '#009dd4',
    mySin500: '#fcb000', // Yellow/Gold (My Sin)
    japonica500: '#c48168', // Pink/Brown (Japonica)
    fieryOrange500: '#da7f26', // Orange
  }

  const youtubeResources = [
    {
      title: "Computer Networking Full Course – 6 Hours",
      url: "https://www.youtube.com/watch?v=IPv6",
      image: "https://img.freepik.com/free-vector/data-center-isometric-flowchart_1284-17130.jpg?semt=ais_hybrid&w=740&q=80",
      icon: <Youtube className="w-8 h-8" style={{ color: colors.siren500 }} />,
      description:
        "A complete beginner-friendly networking course covering all major fundamentals in 6 hours, perfect for a deep dive."
    },
    {
      title: "OSI Model & TCP/IP Explained Easily",
      url: "https://www.youtube.com/watch?v=abcdef", // Placeholder, find a good OSI video
      image: "https://www.network-supply.com/cdn/shop/articles/ChatGPT_Image_Sep_15_2025_11_29_37_AM.png?v=1757953612",
      icon: <Cpu className="w-8 h-8" style={{ color: colors.mySin500 }} />,
      description: "Understand all 7 layers of the OSI model with visual examples and packet flow. Essential foundation."
    },
    {
      title: "Subnetting Masterclass in 30 Minutes",
      url: "https://www.youtube.com/watch?v=subnetting", // Placeholder
      image: "https://cdn.prod.website-files.com/5b6df8bb681f89c158b48f6b/5f3535e4f993fb5645d23156_content-img.jpg",
      icon: <Zap className="w-8 h-8" style={{ color: colors.japonica500 }} />,
      description: "A fast-paced guide to mastering IP subnetting (CIDR), VLSM, and addressing."
    }
  ];

  const officialResources = [
    {
      title: "Cisco Networking Docs (CCNA/CCNP)",
      url: "https://www.cisco.com/c/en/us/solutions/index.html",
      image: "https://images.sftcdn.net/images/t_app-cover-s,f_auto/p/2ec1f5ca-9f61-4e3a-9983-7ec36d2bfbaf/2178131042/packet-tracer-screenshot.jpg",
      icon: <Globe className="w-8 h-8" style={{ color: colors.minsk500 }} />,
      description: "Official Cisco documentation for routers, switches, protocols, and troubleshooting. Crucial for certification."
    },
    {
      title: "CompTIA Network+ Guide & Objectives",
      url: "https://www.comptia.org/certifications/network",
      image: "http://googleusercontent.com/image_collection/image_retrieval/11078886831955971416[0]",
      icon: <Book className="w-8 h-8" style={{ color: colors.minsk400 }} />,
      description: "Professional study guide and official objectives for the Network+ certification exam."
    },
    {
      title: "RFC Database (Internet Standards)",
      url: "https://www.rfc-editor.org/",
      image: "http://googleusercontent.com/image_collection/image_retrieval/11078886831955971416[1]",
      icon: <Terminal className="w-8 h-8" style={{ color: colors.minsk900 }} />,
      description: "The authoritative source for internet protocol specifications (TCP, IP, HTTP, etc.)."
    }
  ];
  
  const interactiveLabs = [
    {
      title: "Cisco Packet Tracer (Download)",
      url: "https://www.netacad.com/courses/packet-tracer",
      image: "http://googleusercontent.com/image_collection/image_retrieval/11078886831955971416[2]",
      icon: <Beaker className="w-8 h-8" style={{ color: colors.shakespeare400 }} />,
      description: "Official simulation tool for practicing router and switch configuration in a virtual lab environment."
    },
    {
      title: "Online Subnet Calculator",
      url: "https://www.subnet-calculator.com/",
      image: "http://googleusercontent.com/image_collection/image_retrieval/11078886831955971416[3]",
      icon: <Cpu className="w-8 h-8" style={{ color: colors.fieryOrange500 }} />,
      description: "A quick, browser-based tool for calculating IP addresses, subnet masks, and ranges."
    },
    {
      title: "Wireshark Network Analyzer",
      url: "https://www.wireshark.org/",
      image: "http://googleusercontent.com/image_collection/image_retrieval/9876060880124118648[0]",
      icon: <Zap className="w-8 h-8" style={{ color: colors.shakespeare600 }} />,
      description: "The world's foremost network protocol analyzer. Essential for deep packet inspection."
    }
  ];

  const ResourceCard = ({ item, index, delayOffset }) => (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.03, boxShadow: "0 10px 15px rgba(0, 0, 0, 0.2)" }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 + delayOffset }}
      // Ensure the card stands out against the dark background
      className="bg-white rounded-xl overflow-hidden shadow-2xl transition duration-300 block border-t-4 border-b-4 border-opacity-70 border-[#e0e8ff] hover:border-[#626af2]" // Minsk-100 and Minsk-500
    >
      <div className="h-40 w-full overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          // Fallback image source on error
          onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/600x400/4f46e5/ffffff?text=Image+Loading+Failed"; }}
          className="w-full h-full object-cover transition duration-500 hover:scale-110"
        />
      </div>
      <div className="p-5">
        <div className="flex items-start gap-4 mb-3">
          {item.icon}
          <h3 className="font-extrabold text-lg leading-snug text-gray-900">{item.title}</h3>
        </div>
        <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
      </div>
    </motion.a>
  );

  const Section = ({ title, resources, titleColor, delayOffset }) => (
    <section className="mb-16">
      <h2 className={`text-3xl font-extrabold ${titleColor} mb-8 border-b-4 border-opacity-30 pb-2`}>
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {resources.map((item, index) => (
          <ResourceCard key={index} item={item} index={index} delayOffset={delayOffset} />
        ))}
      </div>
    </section>
  );
  
  // URL for a subtle network/tech pattern background image
  // Updated to a dark blue, high-tech placeholder for better visual appeal
  // const backgroundImageUrl = "https://img.freepik.com/free-photo/online-network-internet-connection-digital-concept_53876-21164.jpg?semt=ais_hybrid&w=740&q=80";


  return (
    <div 
      className="p-4 sm:p-10 min-h-screen font-inter bg-gray-100 "
      // style={{
      //   // Apply fixed background image for a professional feel
      //   backgroundImage: `url(${backgroundImageUrl})`,
      //   backgroundSize: 'cover',
      //   backgroundAttachment: 'fixed',
      //   backgroundColor: '#0f172a', // Fallback color
      // }}
    >
      
      {/* Semi-transparent overlay to ensure text readability */}
      <div className="absolute inset-0  pointer-events-none"></div>

      {/* Main Content Container (z-index to be on top of the overlay) */}
      <div className="relative z-10">
        <header className="max-w-4xl mx-auto text-center mb-12 py-8 bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl">
          <h1 className="text-5xl font-black tracking-tight mb-3" style={{ color: colors.minsk900 }}>
            The Networking Learning Hub
          </h1>
          <p className="text-xl text-gray-600 font-light">
            Protocols, Architecture, and Practical Skills: Your guide to mastering the network layer.
          </p>
        </header>

        {/* Instructional Diagram for the OSI Model */}
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <p className="text-sm text-black-200 mb-4">
            Understanding the communication layers is crucial for any network engineer.
          </p>
                  </div>

        <div className="max-w-6xl mx-auto ">
          <Section 
            title="Top Video Tutorials (Visual Learning)"
            resources={youtubeResources}
            titleColor="text-black border-none" // Use white for titles on dark background
            delayOffset={0.0}
          />

          <Section 
            title="Official Documentation & Certification Guides"
            resources={officialResources}
            titleColor="text-black border-none" // Use white for titles on dark background
            delayOffset={0.3}
          />
          
          <Section 
            title="Interactive Labs & Tools (Hands-on Practice)"
            resources={interactiveLabs}
            titleColor="text-black border-none" // Use white for titles on dark background
            delayOffset={0.6}
          />
        </div>
      </div>
    </div>
  );
}