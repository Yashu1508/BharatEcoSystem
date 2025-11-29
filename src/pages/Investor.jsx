// import React from "react";
// import { FaUserTie, FaHandshake, FaChartLine } from "react-icons/fa";

// const Investor = () => {
//   return (
//     <div className="min-h-screen bg-[var(--color-minsk-50)] py-16 px-6">

//       <h1 className="text-4xl font-bold text-center text-[var(--color-minsk-900)]">
//         Investor Dashboard
//       </h1>
//       <p className="text-center mt-3 text-gray-600 max-w-2xl mx-auto">
//         Connect with startups, explore investment opportunities, and track your portfolio growth.
//       </p>

//       {/* Investor features */}
//       <div className="max-w-6xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

//         {/* Feature 1 */}
//         <div className="p-6 bg-white shadow rounded-2xl hover:shadow-xl transition">
//           <div className="text-4xl text-[var(--color-minsk-700)]">
//             <FaUserTie />
//           </div>
//           <h3 className="text-xl font-semibold mt-4">Startup Connections</h3>
//           <p className="text-gray-600 mt-2">
//             Discover promising startups and connect with founders for funding opportunities.
//           </p>
//         </div>

//         {/* Feature 2 */}
//         <div className="p-6 bg-white shadow rounded-2xl hover:shadow-xl transition">
//           <div className="text-4xl text-[var(--color-fiery-orange-600)]">
//             <FaHandshake />
//           </div>
//           <h3 className="text-xl font-semibold mt-4">Collaboration</h3>
//           <p className="text-gray-600 mt-2">
//             Join mentorship programs, advisory boards, and co-investment opportunities.
//           </p>
//         </div>

//         {/* Feature 3 */}
//         <div className="p-6 bg-white shadow rounded-2xl hover:shadow-xl transition">
//           <div className="text-4xl text-[var(--color-shakespeare-600)]">
//             <FaChartLine />
//           </div>
//           <h3 className="text-xl font-semibold mt-4">Track Portfolio</h3>
//           <p className="text-gray-600 mt-2">
//             Monitor your investments, funding rounds, and startup performance metrics.
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Investor;


// import React from "react";
// import { motion } from "framer-motion";
// import { Users, Handshake, Activity, TrendingUp, DollarSign, ArrowRight, Layers, Briefcase, MinusCircle, PlusCircle } from "lucide-react";

// // --- 1. Define Custom Colors (Using values from the previous file) ---
// const colors = {
//     // Modern, darker text/elements
//     'minsk-900': '#1F2937', // Dark Gray (Text)
//     // Clean, light background
//     'minsk-50': '#F9FAFB', // Very Light Gray (Background)
    
//     // Vibrant startup accents
//     'siren-600': '#0D9488', // Teal (Primary Accent - Security/Fintech)
//     'my-sin-500': '#F59E0B', // Amber (Highlight/Button - SaaS/Web)
//     'my-sin-600': '#D97706', // Darker Amber for hover
//     'protocols': '#10B981', // Emerald (AI/HealthTech)
//     'minsk-800': '#4C1D95', // Deep Violet
//     'red-500': '#EF4444', // Red for losses
// };

// // --- 2. Dashboard Data ---
// const investorFeatures = [
//     {
//         title: "Startup Discovery",
//         icon: Users,
//         desc: "Access a curated deal flow of high-potential, verified startups across key sectors like AI, SaaS, and Fintech.",
//         color: colors['protocols'],
//         delay: 0.3,
//     },
//     {
//         title: "Co-Investment & Syndicates",
//         icon: Handshake,
//         desc: "Join trusted partners and funds on large deals, leveraging collective expertise and shared risk.",
//         color: colors['my-sin-500'],
//         delay: 0.45,
//     },
//     {
//         title: "Real-time Portfolio Monitoring",
//         icon: Activity,
//         desc: "Monitor your investments with comprehensive metrics, valuation updates, and governance reports.",
//         color: colors['siren-600'],
//         delay: 0.6,
//     },
// ];

// const statsData = [
//     { label: "Total Committed Capital", value: "$12.8M", icon: DollarSign, color: colors['siren-600'] },
//     { label: "Active Deals in Pipeline", value: "9", icon: Briefcase, color: colors['my-sin-500'] },
// ];

// const portfolioData = [
//     { name: "Quantum Leap AI", valuation: "$5.2M", change: "+12.5%", color: colors['protocols'], trendIcon: PlusCircle },
//     { name: "SecureNet Defense", valuation: "$3.1M", change: "+8.9%", color: colors['siren-600'], trendIcon: PlusCircle },
//     { name: "FinTech Pro", valuation: "$4.5M", change: "-2.1%", color: colors['red-500'], trendIcon: MinusCircle },
//     { name: "HealthSphere Diagnostics", valuation: "$2.9M", change: "+1.3%", color: colors['protocols'], trendIcon: PlusCircle },
// ];

// const sectorAllocation = [
//     { sector: "AI/ML", percentage: 40, color: colors['protocols'] },
//     { sector: "Fintech", percentage: 35, color: colors['siren-600'] },
//     { sector: "SaaS", percentage: 25, color: colors['my-sin-500'] },
// ];

// // --- 3. Modular Components ---

// const StatCard = ({ item, index }) => (
//     <motion.div
//         initial={{ opacity: 0, x: -20 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
//         className="flex items-center p-6 bg-white rounded-2xl shadow-lg border-l-4"
//         style={{ borderLeftColor: item.color }}
//     >
//         <div className="p-3 rounded-full mr-4" style={{ backgroundColor: `${item.color}15` }}>
//             <item.icon className="w-6 h-6" style={{ color: item.color }} />
//         </div>
//         <div>
//             <p className="text-sm font-medium text-gray-500 uppercase">{item.label}</p>
//             <p className="text-3xl font-extrabold" style={{ color: colors['minsk-900'] }}>{item.value}</p>
//         </div>
//     </motion.div>
// );

// const FeatureCard = ({ item }) => (
//     <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.7, delay: item.delay }}
//         // Enhanced hover effect
//         whileHover={{ scale: 1.03, boxShadow: `0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 5px ${item.color}30` }}
//         className="p-8 bg-white rounded-3xl shadow-xl transition-all duration-300 flex flex-col justify-start border-t-8 border-b-2"
//         style={{ borderTopColor: item.color }}
//     >
//         <div className="text-5xl mb-4 p-3 inline-flex rounded-xl" style={{ backgroundColor: `${item.color}20` }}>
//             <item.icon className="w-8 h-8" style={{ color: item.color }} />
//         </div>
//         <h3 className="text-2xl font-bold mb-3" style={{ color: colors['minsk-900'] }}>
//             {item.title}
//         </h3>
//         <p className="text-gray-600 flex-grow">
//             {item.desc}
//         </p>
//         <a href="#" className="mt-6 inline-flex items-center font-bold text-base transition duration-300 group" style={{ color: item.color }}>
//             Explore Module
//             <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
//         </a>
//     </motion.div>
// );

// const PortfolioSnapshot = () => (
//     <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8, delay: 0.8 }}
//         className="bg-white p-8 rounded-3xl shadow-2xl col-span-1 md:col-span-2 lg:col-span-1 border-t-8"
//         style={{ borderTopColor: colors['minsk-900'] }}
//     >
//         <h2 className="text-3xl font-extrabold mb-8 flex items-center" style={{ color: colors['minsk-900'] }}>
//             <Layers className="w-6 h-6 mr-3" style={{ color: colors['my-sin-500'] }} />
//             Portfolio Snapshot
//         </h2>

//         {/* Sector Allocation Mini-Chart (Visual Content) */}
//         <div className="mb-8">
//             <h3 className="text-lg font-semibold mb-3 text-gray-700">Sector Allocation</h3>
//             <div className="flex w-full h-4 rounded-full overflow-hidden">
//                 {sectorAllocation.map((item, index) => (
//                     <motion.div
//                         key={index}
//                         initial={{ width: 0 }}
//                         animate={{ width: `${item.percentage}%` }}
//                         transition={{ duration: 1.5, delay: 1.0 + index * 0.1 }}
//                         className="h-full"
//                         style={{ backgroundColor: item.color }}
//                         title={`${item.sector}: ${item.percentage}%`}
//                     />
//                 ))}
//             </div>
//             <div className="flex justify-between mt-2 text-sm text-gray-600">
//                 {sectorAllocation.map((item, index) => (
//                     <div key={index} className="flex items-center">
//                         <span className="inline-block w-2 h-2 rounded-full mr-1" style={{ backgroundColor: item.color }}></span>
//                         {item.sector} ({item.percentage}%)
//                     </div>
//                 ))}
//             </div>
//         </div>


//         {/* Top Investments List */}
//         <div className="mt-8">
//             <h3 className="text-lg font-semibold mb-4 text-gray-700">Top Investments</h3>
//             <ul className="space-y-4">
//                 {portfolioData.map((item, index) => (
//                     <motion.li
//                         key={index}
//                         initial={{ opacity: 0, x: -20 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
//                         className="flex justify-between items-center p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition"
//                     >
//                         <div className="flex items-center">
//                             <span className="inline-block w-3 h-3 rounded-full mr-3" style={{ backgroundColor: item.color }}></span>
//                             <span className="font-semibold" style={{ color: colors['minsk-900'] }}>{item.name}</span>
//                         </div>
//                         <div className="flex items-center space-x-4">
//                             <span className="text-sm font-medium text-gray-500">{item.valuation}</span>
//                             <span 
//                                 className={`text-sm font-bold flex items-center px-2 py-0.5 rounded-full ${item.change.startsWith('+') ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}
//                             >
//                                 <item.trendIcon className="w-3 h-3 mr-1" />
//                                 {item.change}
//                             </span>
//                         </div>
//                     </motion.li>
//                 ))}
//             </ul>
//         </div>
//     </motion.div>
// );


// // --- 4. Main Investor Component (Renamed to Investor) ---
// const Investor = () => {
//     return (
//         <div className="min-h-screen w-full font-['Inter']" style={{ backgroundColor: colors['minsk-50'] }}>
            
//             {/* Header Section */}
//             <motion.header 
//                 className="pt-20 pb-16 px-4 text-center"
//                 initial={{ opacity: 0, y: -30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8 }}
//             >
//                 <p className="text-base font-semibold uppercase tracking-widest mb-2" style={{ color: colors['siren-600'] }}>
//                     Venture Capital
//                 </p>
//                 <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight" style={{ color: colors['minsk-900'] }}>
//                     The <span style={{ color: colors['my-sin-500'] }}>Investor</span> Nexus
//                 </h1>
//                 <p className="text-lg mt-4 text-gray-500 max-w-3xl mx-auto">
//                     A comprehensive platform to manage your deal pipeline, track portfolio health, and connect with top founders globally.
//                 </p>
//             </motion.header>

//             <main className="max-w-7xl mx-auto px-4 pb-20">

//                 {/* Dashboard Grid Layout (Stats + Snapshot) */}
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    
//                     {/* Left/Top: Stats Overview */}
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:col-span-2">
//                         {statsData.map((item, index) => (
//                             <StatCard key={index} item={item} index={index} />
//                         ))}
//                          <motion.div
//                             initial={{ opacity: 0, y: 50 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ duration: 0.7, delay: 0.9 }}
//                             className="sm:col-span-2 p-6 bg-white rounded-2xl shadow-lg border border-gray-100"
//                         >
//                             <h3 className="text-xl font-bold mb-2" style={{ color: colors['minsk-900'] }}>
//                                 Performance Index
//                             </h3>
//                             <div className="flex justify-between items-end h-20">
//                                 {/* Simple bar chart representation */}
//                                 {[40, 60, 80, 50, 90, 70, 75, 85].map((height, i) => (
//                                     <motion.div
//                                         key={i}
//                                         initial={{ height: 0, opacity: 0 }}
//                                         animate={{ height: `${height}%`, opacity: 1 }}
//                                         transition={{ duration: 0.8, delay: 1.0 + i * 0.05 }}
//                                         className="w-1/12 rounded-t-sm"
//                                         style={{ backgroundColor: i % 2 === 0 ? colors['protocols'] : colors['siren-600'] }}
//                                     />
//                                 ))}
//                             </div>
//                             <p className="text-sm text-gray-500 mt-2">Overall YTD return: <span className="font-bold text-green-600 flex items-center">
//                                 <TrendingUp className="w-4 h-4 mr-1" /> +15.4%
//                             </span></p>
//                         </motion.div>
//                     </div>

//                     {/* Right: Portfolio Snapshot (New Content) */}
//                     <PortfolioSnapshot />
//                 </div>

//                 {/* Core Features Grid */}
//                 <h2 className="text-4xl font-extrabold mb-10 mt-16 text-center" style={{ color: colors['minsk-900'] }}>
//                     Core Platform Features
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                     {investorFeatures.map((item, index) => (
//                         <FeatureCard key={index} item={item} />
//                     ))}
//                 </div>

//             </main>
//         </div>
//     );
// };

// export default Investor;



import React from "react";
import { motion } from "framer-motion";
import { Users, Handshake, Activity, TrendingUp, DollarSign, ArrowRight, Layers, Briefcase, MinusCircle, PlusCircle } from "lucide-react";

// --- 1. Define Custom Colors ---
const colors = {
    // Modern, darker text/elements
    'minsk-900': '#1F2937', // Dark Gray (Text)
    // Clean, light background
    'minsk-50': '#F9FAFB', // Very Light Gray (Background)
    
    // Vibrant startup accents
    'siren-600': '#0D9488', // Teal (Primary Accent - Security/Fintech)
    'my-sin-500': '#F59E0B', // Amber (Highlight/Button - SaaS/Web)
    'my-sin-600': '#D97706', // Darker Amber for hover
    'protocols': '#10B981', // Emerald (AI/HealthTech)
    'minsk-800': '#4C1D95', // Deep Violet
    'red-500': '#EF4444', // Red for losses
};

// --- 2. Dashboard Data ---
const investorFeatures = [
    {
        title: "Startup Discovery",
        icon: Users,
        desc: "Access a curated deal flow of high-potential, verified startups across key sectors like AI, SaaS, and Fintech.",
        color: colors['protocols'],
        delay: 0.3,
    },
    {
        title: "Co-Investment & Syndicates",
        icon: Handshake,
        desc: "Join trusted partners and funds on large deals, leveraging collective expertise and shared risk.",
        color: colors['my-sin-500'],
        delay: 0.45,
    },
    {
        title: "Real-time Portfolio Monitoring",
        icon: Activity,
        desc: "Monitor your investments with comprehensive metrics, valuation updates, and governance reports.",
        color: colors['siren-600'],
        delay: 0.6,
    },
];

const statsData = [
    { label: "Total Committed Capital", value: "$12.8M", icon: DollarSign, color: colors['siren-600'] },
    { label: "Active Deals in Pipeline", value: "9", icon: Briefcase, color: colors['my-sin-500'] },
];

const portfolioData = [
    { name: "Quantum Leap AI", valuation: "$5.2M", change: "+12.5%", color: colors['protocols'], trendIcon: PlusCircle },
    { name: "SecureNet Defense", valuation: "$3.1M", change: "+8.9%", color: colors['siren-600'], trendIcon: PlusCircle },
    { name: "FinTech Pro", valuation: "$4.5M", change: "-2.1%", color: colors['red-500'], trendIcon: MinusCircle },
    { name: "HealthSphere Diagnostics", valuation: "$2.9M", change: "+1.3%", color: colors['protocols'], trendIcon: PlusCircle },
];

const sectorAllocation = [
    { sector: "AI/ML", percentage: 40, color: colors['protocols'] },
    { sector: "Fintech", percentage: 35, color: colors['siren-600'] },
    { sector: "SaaS", percentage: 25, color: colors['my-sin-500'] },
];

const recentActivity = [
    { action: "Executed wire for Quantum Leap AI", time: "2 hours ago", icon: DollarSign, color: colors['siren-600'] },
    { action: "Reviewed DD documents for Project Hydra", time: "1 day ago", icon: Briefcase, color: colors['my-sin-500'] },
    { action: "Synced latest valuation for FinTech Pro", time: "3 days ago", icon: TrendingUp, color: colors['protocols'] },
];


// --- 3. Modular Components ---

const StatCard = ({ item, index }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
        className="flex items-center p-6 bg-white rounded-2xl shadow-lg border-l-4"
        style={{ borderLeftColor: item.color }}
    >
        <div className="p-3 rounded-full mr-4" style={{ backgroundColor: `${item.color}15` }}>
            <item.icon className="w-6 h-6" style={{ color: item.color }} />
        </div>
        <div>
            <p className="text-sm font-medium text-gray-500 uppercase">{item.label}</p>
            <p className="text-3xl font-extrabold" style={{ color: colors['minsk-900'] }}>{item.value}</p>
        </div>
    </motion.div>
);

const FeatureCard = ({ item }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: item.delay }}
        // Enhanced hover effect
        whileHover={{ scale: 1.03, boxShadow: `0 20px 40px rgba(0, 0, 0, 0.15), 0 0 0 5px ${item.color}30` }}
        className="p-8 bg-white rounded-3xl shadow-xl transition-all duration-300 flex flex-col justify-start border-t-8 border-b-2"
        style={{ borderTopColor: item.color }}
    >
        <div className="text-5xl mb-4 p-3 inline-flex rounded-xl" style={{ backgroundColor: `${item.color}20` }}>
            <item.icon className="w-8 h-8" style={{ color: item.color }} />
        </div>
        <h3 className="text-2xl font-bold mb-3" style={{ color: colors['minsk-900'] }}>
            {item.title}
        </h3>
        <p className="text-gray-600 flex-grow">
            {item.desc}
        </p>
        <a href="#" className="mt-6 inline-flex items-center font-bold text-base transition duration-300 group" style={{ color: item.color }}>
            Explore Module
            <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
        </a>
    </motion.div>
);

const PortfolioSnapshot = () => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="bg-white p-8 rounded-3xl shadow-2xl col-span-1 md:col-span-2 lg:col-span-1 border-t-8"
        style={{ borderTopColor: colors['minsk-900'] }}
    >
        <h2 className="text-3xl font-extrabold mb-8 flex items-center" style={{ color: colors['minsk-900'] }}>
            <Layers className="w-6 h-6 mr-3" style={{ color: colors['my-sin-500'] }} />
            Portfolio Snapshot
        </h2>

        {/* Sector Allocation Mini-Chart (Visual Content) */}
        <div className="mb-8">
            <h3 className="text-lg font-semibold mb-3 text-gray-700">Sector Allocation</h3>
            <div className="flex w-full h-4 rounded-full overflow-hidden">
                {sectorAllocation.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 1.5, delay: 1.0 + index * 0.1 }}
                        className="h-full"
                        style={{ backgroundColor: item.color }}
                        title={`${item.sector}: ${item.percentage}%`}
                    />
                ))}
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-600">
                {sectorAllocation.map((item, index) => (
                    <div key={index} className="flex items-center">
                        <span className="inline-block w-2 h-2 rounded-full mr-1" style={{ backgroundColor: item.color }}></span>
                        {item.sector} ({item.percentage}%)
                    </div>
                ))}
            </div>
        </div>


        {/* Top Investments List */}
        <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4 text-gray-700">Top Investments</h3>
            <ul className="space-y-4">
                {portfolioData.map((item, index) => (
                    <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                        className="flex justify-between items-center p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition"
                    >
                        <div className="flex items-center">
                            <span className="inline-block w-3 h-3 rounded-full mr-3" style={{ backgroundColor: item.color }}></span>
                            <span className="font-semibold" style={{ color: colors['minsk-900'] }}>{item.name}</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-sm font-medium text-gray-500">{item.valuation}</span>
                            <span 
                                className={`text-sm font-bold flex items-center px-2 py-0.5 rounded-full ${item.change.startsWith('+') ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}
                            >
                                <item.trendIcon className="w-3 h-3 mr-1" />
                                {item.change}
                            </span>
                        </div>
                    </motion.li>
                ))}
            </ul>
        </div>
    </motion.div>
);

const ActivityLogCard = () => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9 }}
        className="sm:col-span-2 p-6 bg-white rounded-2xl shadow-lg border border-gray-100"
    >
        <h3 className="text-xl font-bold mb-4" style={{ color: colors['minsk-900'] }}>
            Recent Activity Log
        </h3>
        <ul className="space-y-3">
            {recentActivity.map((item, index) => (
                <li key={index} className="flex items-start p-2 rounded-lg hover:bg-gray-50 transition">
                    <div className="p-2 rounded-full mr-3 flex-shrink-0" style={{ backgroundColor: `${item.color}15` }}>
                        <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div className="flex flex-col flex-grow">
                        <span className="font-medium text-gray-800">{item.action}</span>
                        <span className="text-xs text-gray-400 mt-0.5">{item.time}</span>
                    </div>
                </li>
            ))}
        </ul>
        <button 
            className="mt-4 w-full text-center py-2 text-sm font-semibold rounded-lg transition duration-300 hover:opacity-90"
            style={{ color: colors['siren-600'], backgroundColor: `${colors['siren-600']}10` }}
        >
            View All Activity
        </button>
    </motion.div>
);


// --- 4. Main Investor Component (Renamed to Investor) ---
const Investor = () => {
    return (
        <div className="min-h-screen w-full font-['Inter']" style={{ backgroundColor: colors['minsk-50'] }}>
            
            {/* Header Section */}
            <motion.header 
                className="pt-20 pb-16 px-4 text-center"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <p className="text-base font-semibold uppercase tracking-widest mb-2" style={{ color: colors['siren-600'] }}>
                    Venture Capital
                </p>
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight" style={{ color: colors['minsk-900'] }}>
                    The <span style={{ color: colors['my-sin-500'] }}>Investor</span> Nexus
                </h1>
                <p className="text-lg mt-4 text-gray-500 max-w-3xl mx-auto">
                    A comprehensive platform to manage your deal pipeline, track portfolio health, and connect with top founders globally.
                </p>
            </motion.header>

            <main className="max-w-7xl mx-auto px-4 pb-20">

                {/* Dashboard Grid Layout (Stats + Snapshot) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    
                    {/* Left/Top: Stats Overview (Now with Activity Log) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:col-span-2">
                        {statsData.map((item, index) => (
                            <StatCard key={index} item={item} index={index} />
                        ))}
                        
                        {/* New Content: Activity Log Card replaces Performance Index */}
                        <ActivityLogCard />

                    </div>

                    {/* Right: Portfolio Snapshot */}
                    <PortfolioSnapshot />
                </div>

                {/* Core Features Grid */}
                <h2 className="text-4xl font-extrabold mb-10 mt-16 text-center" style={{ color: colors['minsk-900'] }}>
                    Core Platform Features
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {investorFeatures.map((item, index) => (
                        <FeatureCard key={index} item={item} />
                    ))}
                </div>

            </main>
        </div>
    );
};

export default Investor;