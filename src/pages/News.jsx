import React from "react";
import { motion } from "framer-motion";
import { Zap, Cpu, ShieldHalf, Globe, ChevronRight } from "lucide-react";

// --- 1. Define Custom Colors (Updated for modern/startup aesthetic) ---
const colors = {
    // Modern, darker text/elements
    'minsk-900': '#1F2937', // Dark Gray (Text)
    // Clean, light background
    'minsk-50': '#F9FAFB', // Very Light Gray (Background)
    
    // Vibrant startup accents (using original names but updated, punchier values)
    'siren-600': '#0D9488', // Teal (Cyber Security)
    'my-sin-500': '#F59E0B', // Amber (Highlight/Button)
    'my-sin-600': '#D97706', // Darker Amber for hover
    'protocols': '#10B981', // Emerald (Networking/Protocols)
    'minsk-800': '#4C1D95', // Deep Violet (AI/Fallback)
};

// --- 2. Enhanced Data with Category and Icon ---
const newsData = [
    {
        title: "Cloud Vulnerability Alert",
        category: "Cyber Security",
        icon: <ShieldHalf className="w-4 h-4" color={colors['siren-600']} />,
        desc: "New zero-day vulnerability found in a major cloud provider affecting millions worldwide. Immediate patch recommended.",
        img: "https://images.pexels.com/photos/5380642/pexels-photo-5380642.jpeg",
        color: colors['siren-600']
    },
    {
        title: "AI Adoption Surge in 2025",
        category: "Artificial Intelligence",
        icon: <Cpu className="w-4 h-4" color={colors['minsk-800']} />,
        desc: "AI adoption increases by 70% in startups and enterprise software, reshaping the industry outlook for the next decade.",
        img: "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg",
        color: colors['minsk-800']
    },
    {
        title: "Wi-Fi 7 Router Release",
        category: "Networking",
        icon: <Zap className="w-4 h-4" color={colors['protocols']} />,
        desc: "New Wi-Fi 7 hardware promises blazing-fast speed and ultra-low latency for home and small business networks.",
        img: "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg",
        color: colors['protocols']
    },
    {
        title: "Global Ransomware Increase",
        category: "Cyber Crime",
        icon: <Globe className="w-4 h-4" color={colors['siren-600']} />,
        desc: "Global ransomware attacks see a dramatic 40% surge in the last quarter, primarily targeting critical infrastructure.",
        img: "https://images.pexels.com/photos/5380643/pexels-photo-5380643.jpeg",
        color: colors['siren-600']
    },
    {
        title: "Next.js 15 Alpha Features",
        category: "Web Development",
        icon: <Globe className="w-4 h-4" color={colors['my-sin-500']} />,
        desc: "Preview of new features in Next.js 15, focusing on server components and significant data fetching improvements.",
        img: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg",
        color: colors['my-sin-500']
    },
    {
        title: "Linux Kernel 6.7 Update",
        category: "Operating Systems",
        icon: <Cpu className="w-4 h-4" color={colors['protocols']} />,
        desc: "Major performance and security enhancements rolled out in the latest Linux kernel update, boosting server stability.",
        img: "https://images.pexels.com/photos/403009/pexels-photo-403009.jpeg",
        color: colors['protocols']
    },
];

// --- 3. Modular News Card Component ---
const NewsCard = ({ item, index }) => {
    // Fallback image URL for broken links
    const placeholderUrl = "https://placehold.co/600x400/D1D5DB/1F2937?text=Tech+News";

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{ 
                scale: 1.03, 
                // Cleaner, more defined shadow on hover with a color halo
                boxShadow: `0 10px 20px rgba(0, 0, 0, 0.15), 0 0 0 4px ${item.color}40` 
            }}
            className="rounded-xl overflow-hidden shadow-xl transition-all duration-300 cursor-pointer border-t-8 bg-white" 
            style={{ 
                borderTopColor: item.color, // Highlight top border with category color
            }}
        >
            {/* Image Section */}
            <div className="h-48 w-full overflow-hidden">
                <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition duration-500 hover:scale-105" 
                    // Add onError handler for image fallbacks
                    onError={(e) => { e.target.onerror = null; e.target.src = placeholderUrl; }}
                />
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col justify-between h-full">
                
                {/* Category Tag */}
                <div className="flex items-center mb-3 text-xs font-bold uppercase tracking-widest" style={{ color: item.color }}>
                    {/* Use React.cloneElement to inject classes/props to the icon */}
                    {React.cloneElement(item.icon, { className: "w-4 h-4 mr-2" })}
                    <span>{item.category}</span>
                </div>

                {/* Title and Description */}
                <h2 className="text-xl font-extrabold mb-3 leading-tight" style={{ color: colors['minsk-900'] }}>
                    {item.title}
                </h2>
                
                <p className="mt-1 text-gray-500 text-sm grow">
                    {item.desc}
                </p>

                {/* Read More Link/Button */}
                <a 
                    href="#" 
                    className="mt-5 inline-flex items-center font-bold text-sm transition-transform duration-300 hover:translate-x-1"
                    style={{ color: item.color }}
                    >
                    <span>Read Full Article</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                </a>
            </div>
        </motion.div>
    );
};

// --- 4. Main News Component (Renamed to App for Canvas) ---
const News = () => {
    return (
        <div className="min-h-screen w-full px-4 sm:px-6 py-16 md:py-24" style={{ backgroundColor: colors['minsk-50'] }}>

            {/* Heading */}
            <motion.header 
                className="text-center mb-16 max-w-4xl mx-auto"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <p className="text-base font-bold uppercase tracking-[0.25em] mb-2" style={{ color: colors['siren-600'] }}>
                    Industry Insights
                </p>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mt-2 tracking-tight" style={{ color: colors['minsk-900'] }}>
                    The Tech <span style={{ color: colors['my-sin-500'] }}>Pulse</span> 
                    <span className="block text-3xl sm:text-4xl md:text-5xl font-light mt-2 text-gray-700">Daily News Digest</span>
                </h1>
                <p className="mt-5 text-lg text-gray-500 max-w-3xl mx-auto">
                    Stay up-to-date with critical developments in Cyber Security, AI, Networking, and the broader enterprise software landscape.
                </p>
            </motion.header>

            {/* NEWS GRID */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 md:gap-10">

                {newsData.map((item, index) => (
                    <NewsCard 
                        key={index} 
                        item={item} 
                        index={index} 
                    />
                ))}

            </div>

            <div className="text-center mt-16">
                <motion.a 
                    href="https://yourstory.com/" 
                    className="inline-flex items-center bg-transparent border-2 font-bold text-base md:text-lg px-8 py-3 rounded-full transition-all duration-300 shadow-xl"
                    style={{ 
                        backgroundColor: colors['my-sin-500'], 
                        borderColor: colors['my-sin-500'],
                        color: colors['minsk-900'], // Darker text on bright button
                    }}
                    whileHover={{ 
                        scale: 1.05, 
                        backgroundColor: colors['my-sin-600'], 
                        boxShadow: `0 10px 20px -5px ${colors['my-sin-500']}60`
                    }}
                    whileTap={{ scale: 0.95 }}
                >
                    View All Articles
                </motion.a>
            </div>
        </div>
    );
};

export default News;