// import React from "react";
// import {
//   FaUsers,
//   FaLightbulb,
//   FaPuzzlePiece,
//   FaMapMarkerAlt,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaLinkedin,
//   FaTwitter,
//   FaInstagram,
// } from "react-icons/fa";
// import { Link } from "react-router-dom";

// const Home = () => {
//   return (
//     <>
//       <div className="min-h-screen bg-gradient-to-b from-white to-[var(--color-minsk-50)] text-gray-900">
//         {/* HERO */}
//         <section className="pt-12 pb-16">
//           <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
//             <div>
//               <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-[var(--color-minsk-900)]">
//                 Empowering India’s Startup Ecosystem
//               </h1>
//               <p className="mt-4 text-lg text-gray-600 max-w-xl">
//                 Bharat Ecosystem is a one-stop platform that connects
//                 entrepreneurs, investors, mentors, and ecosystem builders across
//                 India. Register, discover opportunities, and scale together.
//               </p>

//               <div className="mt-6 flex flex-wrap gap-3">
//                 <Link
//                   to="/register"
//                   className="inline-block bg-[var(--color-minsk-700)] text-white px-5 py-3 rounded-lg font-semibold shadow hover:bg-[var(--color-minsk-800)] transition"
//                 >
//                   Register Now
//                 </Link>
//                 <a
//                   href="#how"
//                   className="inline-block border border-[var(--color-minsk-700)] text-[var(--color-minsk-700)] px-5 py-3 rounded-lg font-medium hover:bg-[var(--color-minsk-50)] transition"
//                 >
//                   How it works
//                 </a>
//               </div>
//             </div>

//             {/* SEARCH BOX */}
//             <div className="order-first lg:order-last">
//               <div className="rounded-2xl bg-white shadow-xl p-6">
//                 <h3 className="text-lg font-semibold mb-3 text-[var(--color-minsk-900)]">
//                   Find startups, mentors & investors
//                 </h3>
//                 <form className="grid grid-cols-1 gap-3">
//                   <input
//                     className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-minsk-500)]"
//                     placeholder="Search startups, mentors, investors..."
//                   />
//                   <div className="flex gap-2">
//                     <select className="flex-1 border border-gray-200 rounded-lg px-4 py-3">
//                       <option>All categories</option>
//                       <option>Startups</option>
//                       <option>Investors</option>
//                       <option>Mentors</option>
//                       <option>Programs</option>
//                     </select>
//                     <button className="bg-[var(--color-minsk-700)] text-white px-5 rounded-lg">
//                       Search
//                     </button>
//                   </div>
//                   <p className="text-xs text-gray-500">
//                     Join the registry to claim your Bharat-ID and get a
//                     personalized dashboard.
//                   </p>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* FEATURES */}
//         <section id="features" className="py-12">
//           <div className="max-w-6xl mx-auto px-6 text-center">
//             <h2 className="text-3xl font-bold text-[var(--color-minsk-900)]">
//               What we do
//             </h2>
//             <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
//               We provide a centralized registry, discovery tools, mentorship and
//               programs that amplify startup growth across India.
//             </p>

//             <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 ">
//               <div className="p-6 bg-white rounded-2xl shadow hover:shadow">
//                 <div className="text-[var(--color-minsk-600)] text-3xl">
//                   <FaUsers />
//                 </div>
//                 <h3 className="mt-4 font-semibold">Central Registry</h3>
//                 <p className="mt-2 text-gray-600">
//                   A unified database of founders, investors, mentors and
//                   ecosystem builders.
//                 </p>
//               </div>

//               <div className="p-6 bg-white rounded-2xl shadow hover:shadow">
//                 <div className="text-[var(--color-my-sin-600)] text-3xl">
//                   <FaLightbulb />
//                 </div>
//                 <h3 className="mt-4 font-semibold">Mentorship & Programs</h3>
//                 <p className="mt-2 text-gray-600">
//                   Access curated mentorship (MAARG), training and accelerator
//                   programs.
//                 </p>
//               </div>

//               <div className="p-6 bg-white rounded-2xl shadow hover:shadow">
//                 <div className="text-[var(--color-shakespeare-500)] text-3xl">
//                   <FaPuzzlePiece />
//                 </div>
//                 <h3 className="mt-4 font-semibold">
//                   Discovery & Collaboration
//                 </h3>
//                 <p className="mt-2 text-gray-600">
//                   Find partners, co-founders, investors and co-create solutions
//                   at scale.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* HOW IT WORKS */}
//         <section
//           id="how"
//           className="py-12 bg-gradient-to-b from-white to-[var(--color-minsk-50)]"
//         >
//           <div className="max-w-6xl mx-auto px-6">
//             <h2 className="text-3xl font-bold text-center text-[var(--color-minsk-900)]">
//               How it works
//             </h2>
//             <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
//               {[1, 2, 3].map((num, index) => (
//                 <div key={index} className="p-6 text-center">
//                   <div className="mx-auto w-14 h-14 rounded-full bg-[var(--color-minsk-100)] flex items-center justify-center text-[var(--color-minsk-700)] font-bold">
//                     {num}
//                   </div>
//                   <h4 className="mt-4 font-semibold">
//                     {num === 1
//                       ? "Register"
//                       : num === 2
//                       ? "Get Bharat-ID"
//                       : "Connect & Scale"}
//                   </h4>
//                   <p className="mt-2 text-gray-600">
//                     {num === 1 &&
//                       "Create your profile and choose your role: founder, investor, mentor or partner."}
//                     {num === 2 &&
//                       "Each registered participant receives a unique Bharat-ID for better discoverability."}
//                     {num === 3 &&
//                       "Discover opportunities, join programs, and collaborate with the ecosystem."}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* INITIATIVES */}
//         <section id="initiatives" className="py-12">
//           <div className="max-w-6xl mx-auto px-6">
//             <h2 className="text-3xl font-bold text-center text-[var(--color-minsk-900)]">
//               Programs & Initiatives
//             </h2>
//             <p className="text-center text-gray-600 mt-3">
//               National programs, sectoral challenges and regional enablement to
//               support founders.
//             </p>

//             <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//               <article className="p-6 bg-white rounded-2xl shadow">
//                 <h3 className="font-semibold">MAARG Mentorship</h3>
//                 <p className="mt-2 text-gray-600">
//                   Mentorship and advisory for early stage founders to access
//                   expertise and build resilience.
//                 </p>
//               </article>

//               <article className="p-6 bg-white rounded-2xl shadow">
//                 <h3 className="font-semibold">Startup Mahakumbh</h3>
//                 <p className="mt-2 text-gray-600">
//                   Large-scale events that bring together startups, investors and
//                   policy makers.
//                 </p>
//               </article>

//               <article className="p-6 bg-white rounded-2xl shadow">
//                 <h3 className="font-semibold">Sector Challenges</h3>
//                 <p className="mt-2 text-gray-600">
//                   Problem statements and funding opportunities aligned to
//                   national priorities.
//                 </p>
//               </article>
//             </div>
//           </div>
//         </section>

//         {/* IMPACT */}
//         <section className="py-12 bg-[var(--color-minsk-100)]">
//           <div className="max-w-6xl mx-auto px-6 text-center">
//             <h2 className="text-3xl font-bold text-[var(--color-minsk-900)]">
//               Impact so far
//             </h2>
//             <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
//               Connecting thousands of startups, mentors and investors across
//               India — enabling discovery, funding and collaboration.
//             </p>

//             <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
//               <div className="p-6 bg-white rounded-2xl shadow">
//                 <div className="text-3xl font-bold text-[var(--color-minsk-700)]">
//                   12k+
//                 </div>
//                 <div className="text-sm text-gray-600 mt-1">
//                   Registered stakeholders
//                 </div>
//               </div>

//               <div className="p-6 bg-white rounded-2xl shadow">
//                 <div className="text-3xl font-bold text-[var(--color-minsk-700)]">
//                   4.5k+
//                 </div>
//                 <div className="text-sm text-gray-600 mt-1">
//                   Startups discovered
//                 </div>
//               </div>

//               <div className="p-6 bg-white rounded-2xl shadow">
//                 <div className="text-3xl font-bold text-[var(--color-minsk-700)]">
//                   1.2k+
//                 </div>
//                 <div className="text-sm text-gray-600 mt-1">Mentor matches</div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* CTA */}
//         <section className="py-12">
//           <div className="max-w-4xl mx-auto px-6 text-center bg-white rounded-2xl shadow p-10">
//             <h3 className="text-2xl font-bold text-[var(--color-minsk-900)]">
//               Ready to join the Bharat Ecosystem?
//             </h3>
//             <p className="mt-3 text-gray-600">
//               Register your profile and start connecting with relevant
//               stakeholders.
//             </p>
//             <div className="mt-6">
//               <a
//                 href="/register"
//                 className="inline-block bg-[var(--color-minsk-700)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-minsk-800)] transition"
//               >
//                 Create your Bharat-ID
//               </a>
//             </div>
//           </div>
//         </section>
//       </div>
//     </>
//   );
// };

// export default Home;



// import React from "react";
// import {
//   FaUsers,
//   FaLightbulb,
//   FaPuzzlePiece,
// } from "react-icons/fa";
// import { motion } from "framer-motion";
// import img from "../assets/img-1.png"


// const Home = () => {
//   return (
//     <div
//       className="min-h-screen bg-cover bg-center text-gray-900"
//       style={{ 
//         backgroundImage: `url(${img})` 
//       }} // Web URL background image
//     >
//       {/* HERO */}
//       <section className="pt-12 pb-16">
//         <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1 }}
//           >
//             <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-(--color-minsk-900)">
//               Empowering India’s Startup Ecosystem
//             </h1>
//             <p className="mt-4 text-lg text-gray-600 max-w-xl">
//               Bharat Ecosystem is a one-stop platform that connects entrepreneurs, investors, mentors,
//               and ecosystem builders across India. Register, discover opportunities, and scale together.
//             </p>

//             <div className="mt-6 flex flex-wrap gap-3">
//               <a 
//                 href="/register"
//                 className="inline-block bg-(--color-minsk-700) text-white px-5 py-3 rounded-lg font-semibold shadow hover:bg-(--color-minsk-800) transition"
//               >
//                 Register Now
//               </a>
//               <a
//                 href="#how"
//                 className="inline-block border border-(--color-minsk-700)] text-(--color-minsk-700) px-5 py-3 rounded-lg font-medium hover:bg-(--color-minsk-50) transition"
//               >
//                 How it works
//               </a>
//             </div>
//           </motion.div>

//           {/* SEARCH BOX */}
//           <motion.div
//             className="order-first lg:order-last rounded-2xl bg-white shadow-xl p-6"
//             initial={{ opacity: 0, x: 50 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 1 }}
//           >
//             <h3 className="text-lg font-semibold mb-3 text-(--color-minsk-900)">
//               Find startups, mentors & investors
//             </h3>
//             <form className="grid grid-cols-1 gap-3">
//               <input
//                 className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-(--color-minsk-500)"
//                 placeholder="Search startups, mentors, investors..."
//               />
//               <div className="flex gap-2">
//                 <select className="flex-1 border border-gray-200 rounded-lg px-4 py-3">
//                   <option>All categories</option>
//                   <option>Startups</option>
//                   <option>Investors</option>
//                   <option>Mentors</option>
//                   <option>Programs</option>
//                 </select>
//                 <button className="bg-(--color-minsk-700) text-white px-5 rounded-lg">
//                   Search
//                 </button>
//               </div>
//               <p className="text-xs text-gray-500">
//                 Join the registry to claim your Bharat-ID and get a personalized dashboard.
//               </p>
//             </form>
//           </motion.div>
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section id="features" className="py-12">
//         <div className="max-w-6xl mx-auto px-6 text-center">
//           <h2 className="text-3xl font-bold text-(--color-minsk-900)">What we do</h2>
//           <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
//             We provide a centralized registry, discovery tools, mentorship and programs that amplify startup growth across India.
//           </p>

//           <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
//             <motion.div
//               className="p-6 bg-white rounded-2xl shadow hover:shadow"
//               whileHover={{ scale: 1.05 }}
//             >
//               <div className="text-(--color-minsk-600) text-3xl"><FaUsers /></div>
//               <h3 className="mt-4 font-semibold">Central Registry</h3>
//               <p className="mt-2 text-gray-600">A unified database of founders, investors, mentors and ecosystem builders.</p>
//             </motion.div>

//             <motion.div
//               className="p-6 bg-white rounded-2xl shadow hover:shadow"
//               whileHover={{ scale: 1.05 }}
//             >
//               <div className="text-(--color-my-sin-600) text-3xl"><FaLightbulb /></div>
//               <h3 className="mt-4 font-semibold">Mentorship & Programs</h3>
//               <p className="mt-2 text-gray-600">Access curated mentorship (MAARG), training and accelerator programs.</p>
//             </motion.div>

//             <motion.div
//               className="p-6 bg-white rounded-2xl shadow hover:shadow"
//               whileHover={{ scale: 1.05 }}
//             >
//               <div className="text-(--color-shakespeare-500) text-3xl"><FaPuzzlePiece /></div>
//               <h3 className="mt-4 font-semibold">Discovery & Collaboration</h3>
//               <p className="mt-2 text-gray-600">Find partners, co-founders, investors and co-create solutions at scale.</p>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section id="how" className="py-12 bg-linear-to-b from-white to-(--color-minsk-50)">
//         <div className="max-w-6xl mx-auto px-6">
//           <h2 className="text-3xl font-bold text-center text-(--color-minsk-900)">How it works</h2>
//           <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
//             {[1, 2, 3].map((num, index) => (
//               <motion.div
//                 key={index}
//                 className="p-6 text-center"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.3 }}
//               >
//                 <div className="mx-auto w-14 h-14 rounded-full bg-[var(--color-minsk-100)] flex items-center justify-center text-[var(--color-minsk-700)] font-bold">
//                   {num}
//                 </div>
//                 <h4 className="mt-4 font-semibold">
//                   {num === 1 ? "Register" : num === 2 ? "Get Bharat-ID" : "Connect & Scale"}
//                 </h4>
//                 <p className="mt-2 text-gray-600">
//                   {num === 1 &&
//                     "Create your profile and choose your role: founder, investor, mentor or partner."}
//                   {num === 2 &&
//                     "Each registered participant receives a unique Bharat-ID for better discoverability."}
//                   {num === 3 &&
//                     "Discover opportunities, join programs, and collaborate with the ecosystem."}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* INITIATIVES */}
//       <section id="initiatives" className="py-12">
//         <div className="max-w-6xl mx-auto px-6">
//           <h2 className="text-3xl font-bold text-center text-[var(--color-minsk-900)]">Programs & Initiatives</h2>
//           <p className="text-center text-gray-600 mt-3">National programs, sectoral challenges and regional enablement to support founders.</p>

//           <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             <motion.article
//               className="p-6 bg-white rounded-2xl shadow"
//               whileHover={{ scale: 1.03 }}
//             >
//               <h3 className="font-semibold">MAARG Mentorship</h3>
//               <p className="mt-2 text-gray-600">Mentorship and advisory for early stage founders to access expertise and build resilience.</p>
//             </motion.article>

//             <motion.article
//               className="p-6 bg-white rounded-2xl shadow"
//               whileHover={{ scale: 1.03 }}
//             >
//               <h3 className="font-semibold">Startup Mahakumbh</h3>
//               <p className="mt-2 text-gray-600">Large-scale events that bring together startups, investors and policy makers.</p>
//             </motion.article>

//             <motion.article
//               className="p-6 bg-white rounded-2xl shadow"
//               whileHover={{ scale: 1.03 }}
//             >
//               <h3 className="font-semibold">Sector Challenges</h3>
//               <p className="mt-2 text-gray-600">Problem statements and funding opportunities aligned to national priorities.</p>
//             </motion.article>
//           </div>
//         </div>
//       </section>

//       {/* IMPACT */}
//       <section className="py-12 bg-[var(--color-minsk-100)]">
//         <div className="max-w-6xl mx-auto px-6 text-center">
//           <h2 className="text-3xl font-bold text-[var(--color-minsk-900)]">Impact so far</h2>
//           <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
//             Connecting thousands of startups, mentors and investors across India — enabling discovery, funding and collaboration.
//           </p>

//           <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
//             <motion.div className="p-6 bg-white rounded-2xl shadow" whileHover={{ scale: 1.05 }}>
//               <div className="text-3xl font-bold text-[var(--color-minsk-700)]">12k+</div>
//               <div className="text-sm text-gray-600 mt-1">Registered stakeholders</div>
//             </motion.div>

//             <motion.div className="p-6 bg-white rounded-2xl shadow" whileHover={{ scale: 1.05 }}>
//               <div className="text-3xl font-bold text-[var(--color-minsk-700)]">4.5k+</div>
//               <div className="text-sm text-gray-600 mt-1">Startups discovered</div>
//             </motion.div>

//             <motion.div className="p-6 bg-white rounded-2xl shadow" whileHover={{ scale: 1.05 }}>
//               <div className="text-3xl font-bold text-[var(--color-minsk-700)]">1.2k+</div>
//               <div className="text-sm text-gray-600 mt-1">Mentor matches</div>
//             </motion.div>
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="py-12">
//         <div className="max-w-4xl mx-auto px-6 text-center bg-white rounded-2xl shadow p-10">
//           <h3 className="text-2xl font-bold text-[var(--color-minsk-900)]">Ready to join the Bharat Ecosystem?</h3>
//           <p className="mt-3 text-gray-600">Register your profile and start connecting with relevant stakeholders.</p>
//           <div className="mt-6">
//             <a
//               href="/register"
//               className="inline-block bg-[var(--color-minsk-700)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-minsk-800)] transition"
//             >
//               Create your Bharat-ID
//             </a>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;


// import React, { useState, useEffect, useRef } from "react";
// import {
//   Users, // Replaced FaUsers
//   Lightbulb, // Replaced FaLightbulb
//   Puzzle, // Replaced FaPuzzlePiece
//   Search, // Replaced FaSearch
// } from "lucide-react"; 
// import { motion } from "framer-motion";

// // Placeholder URL for the background image, replacing the local import.
// const img = "https://placehold.co/1920x1080/000000/00FFFF?text=Digital+Network+Grid";

// // Custom Color Palette Mapping (Using Tailwind arbitrary values)
// const COLORS = {
//   'minsk-900': '#3f357f', // Main Text / Heading
//   'minsk-700': '#5d52a2', // Primary Button / Highlight
//   'minsk-800': '#4c438f', // Primary Button Hover
//   'minsk-500': '#8c84d1', // Focus Ring
//   'minsk-100': '#e0e0f5', // Light Background
//   'minsk-50': '#f0f0ff',  // Very Light Background
// };

// // --- Helper Component: The High-Tech Digital Eye Follower ---
// const EyeFollower = ({ eyeCenterRef, pupilAngle }) => {
//     return (
//         // Outer Container (The Sclera/Main Housing) - Dark Background
//         // W-20 H-20 ensures the previously requested large size is maintained
//         <div 
//             ref={eyeCenterRef} 
//             className="w-20 h-20 bg-black rounded-full flex items-center justify-center relative overflow-hidden shadow-2xl transition-transform duration-300 transform hover:scale-110"
//             style={{
//                 // Subtle outer glow for the entire structure
//                 boxShadow: '0 0 20px rgba(0, 255, 255, 0.4)', 
//                 border: '1px solid #00FFFF50'
//             }}
//         >
//             
//             {/* Digital Iris Base (The glowing blue field, 85% of the container) */}
//             <div 
//                 className="w-[85%] h-[85%] rounded-full absolute"
//                  style={{
//                     // Creates the primary blue glow effect for the digital iris
//                     boxShadow: `0 0 15px #00FFFF, inset 0 0 10px #00FFFF`,
//                     backgroundColor: 'rgba(0, 255, 255, 0.1)', // Light blue tint
//                  }}
//             >
//                 {/* Inner radial gradient to suggest circuitry depth/pattern */}
//                 <div 
//                     className="w-full h-full rounded-full"
//                     style={{
//                         background: 'radial-gradient(circle at center, rgba(0, 255, 255, 0.4) 0%, transparent 70%)',
//                     }}
//                 />
//             </div>

//             {/* Pupil container (for rotation) */}
//             <div
//                 className="absolute w-full h-full flex items-center justify-center"
//                 style={{
//                     // Rotate the container to point towards the cursor
//                     transform: `rotate(${pupilAngle}deg)`,
//                 }}
//             >
//                 {/* Pupil - Dark, centralized, but slightly offset by rotation to track cursor */}
//                 <div
//                     // w-10 h-10 size, dark blue/black color
//                     className="w-10 h-10 bg-[#000033] rounded-full absolute flex items-center justify-center" 
//                     style={{
//                         // Moves the pupil off center relative to the eye's rotation
//                         transform: 'translateX(8px)',
//                         boxShadow: '0 0 5px rgba(0, 255, 255, 0.7)' // Subtle pupil glow
//                     }}
//                 >
//                     {/* Digital Glint 1 (simulating the bright spots in the reference image) */}
//                     <div className="absolute w-2 h-2 bg-cyan-400 rounded-full" style={{ top: '8px', left: '10px' }} />
//                     {/* Digital Glint 2 */}
//                     <div className="absolute w-1 h-1 bg-cyan-200 rounded-full" style={{ bottom: '8px', right: '12px' }} />
//                 </div>
//             </div>
//         </div>
//     );
// };


// const Home = () => {
//   // State for Mouse Tracking
//   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
//   const [pupilAngle, setPupilAngle] = useState(0);
//   const eyeCenterRef = useRef(null);

//   // 1. Mouse Event Listener
//   useEffect(() => {
//     const handleMouseMove = (event) => {
//       // Throttle mouse updates for performance and smooth motion
//       setMousePosition({ x: event.clientX, y: event.clientY });
//     };

//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

//   // 2. Angle Calculation
//   useEffect(() => {
//     if (eyeCenterRef.current) {
//       const rect = eyeCenterRef.current.getBoundingClientRect();
//       // Center of the eye element
//       const center_x = rect.left + rect.width / 2;
//       const center_y = rect.top + rect.height / 2;

//       const deltaX = mousePosition.x - center_x;
//       const deltaY = mousePosition.y - center_y;

//       // Calculate the angle in radians, then convert to degrees
//       const angleRad = Math.atan2(deltaY, deltaX);
//       const angleDeg = angleRad * (180 / Math.PI);
//       
//       // We set the rotation directly.
//       setPupilAngle(angleDeg);
//     }
//   }, [mousePosition]);

//   return (
//     <div
//       className="min-h-screen bg-cover bg-center text-gray-900"
//       style={{
//         // Using the placeholder URL defined above
//         backgroundImage: `url(${img})`, 
//       }}
//     >
//       {/* REMOVED backdrop-blur-sm */}
//       <div className="bg-white/90 min-h-screen"> 
//         {/* HERO */}
//         <section className="pt-24 pb-16">
//           <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
//             {/* Left Column (Text) */}
//             <motion.div
//               initial={{ opacity: 0, y: 50 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 1 }}
//             >
//               <h1 className={`text-4xl md:text-5xl font-extrabold leading-tight text-[${COLORS['minsk-900']}]`}>
//                 Empowering India’s Startup Ecosystem
//               </h1>
//               <p className="mt-4 text-lg text-gray-600 max-w-xl">
//                 Bharat Ecosystem is a one-stop platform that connects entrepreneurs, investors, mentors,
//                 and ecosystem builders across India. Register, discover opportunities, and scale together.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-3">
//                 <a
//                   href="/register"
//                   className={`inline-block bg-[${COLORS['minsk-700']}] text-white px-6 py-3 rounded-xl font-semibold shadow-lg shadow-[${COLORS['minsk-100']}] hover:bg-[${COLORS['minsk-800']}] transition duration-300 transform hover:scale-[1.02]`}
//                 >
//                   Register Now
//                 </a>
//                 <a
//                   href="#how"
//                   className={`inline-block border-2 border-[${COLORS['minsk-700']}] text-[${COLORS['minsk-700']}] px-6 py-3 rounded-xl font-medium hover:bg-[${COLORS['minsk-50']}] transition duration-300 transform hover:scale-[1.02]`}
//                 >
//                   How it works
//                 </a>
//               </div>
//             </motion.div>

//             {/* Right Column WRAPPER: Contains both the card and the absolute eye */}
//             <div className="relative order-first lg:order-last min-h-[350px] w-full">
//               
//               {/* ABSOLUTELY POSITIONED EYE (Top Right, outside the card) */}
//               <motion.div
//                 // Adjusted top position slightly for better centering of the larger eye
//                 className="absolute top-[-40px] right-0 z-20 hidden md:block"
//                 initial={{ opacity: 0, scale: 0.5 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.5, duration: 0.5 }}
//               >
//                 <EyeFollower eyeCenterRef={eyeCenterRef} pupilAngle={pupilAngle} />
//               </motion.div>

//               {/* SEARCH BOX CARD */}
//               <motion.div
//                 className="rounded-3xl bg-white shadow-2xl p-8 w-full"
//                 initial={{ opacity: 0, x: 50 }}
//                 animate={{ opacity: 1, x: 0 }}
//                 transition={{ duration: 1 }}
//               >
//                 <h3 className={`text-xl font-bold text-[${COLORS['minsk-900']}] mb-4`}>
//                   Find startups, mentors & investors
//                 </h3>

//                 <form className="grid grid-cols-1 gap-4">
//                   <div className="relative">
//                       {/* Replaced FaSearch with Search */}
//                       <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
//                       <input
//                           className={`w-full border border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-4 focus:ring-[${COLORS['minsk-500']}]/30 transition`}
//                           placeholder="Search startups, mentors, investors..."
//                       />
//                   </div>
//                   
//                   <div className="flex gap-2">
//                     <select className="flex-1 border border-gray-200 rounded-xl px-4 py-3 appearance-none bg-white">
//                       <option>All categories</option>
//                       <option>Startups</option>
//                       <option>Investors</option>
//                       <option>Mentors</option>
//                       <option>Programs</option>
//                     </select>
//                     <button className={`bg-[${COLORS['minsk-700']}] text-white px-6 rounded-xl font-semibold hover:bg-[${COLORS['minsk-800']}] transition`}>
//                       Search
//                     </button>
//                   </div>
//                   <p className="text-xs text-gray-500 mt-1">
//                     Join the registry to claim your Bharat-ID and get a personalized dashboard.
//                   </p>
//                 </form>
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         {/* FEATURES */}
//         <section id="features" className="py-16">
//           <div className="max-w-6xl mx-auto px-6 text-center">
//             <h2 className={`text-4xl font-bold text-[${COLORS['minsk-900']}]`}>What we do</h2>
//             <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
//               We provide a centralized registry, discovery tools, mentorship and programs that amplify startup growth across India.
//             </p>

//             <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
//               {/* Feature 1 */}
//               <motion.div
//                 className="p-8 bg-white rounded-3xl shadow-xl border border-transparent hover:border-[${COLORS['minsk-100']}]"
//                 whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
//                 transition={{ type: "spring", stiffness: 300, damping: 10 }}
//               >
//                 {/* Replaced FaUsers with Users */}
//                 <div className={`text-[${COLORS['minsk-700']}] text-4xl mb-4`}>
//                   <Users />
//                 </div>
//                 <h3 className={`mt-4 text-xl font-semibold text-[${COLORS['minsk-900']}]`}>
//                   Central Registry
//                 </h3>
//                 <p className="mt-2 text-gray-600">
//                   A unified database of founders, investors, mentors and ecosystem builders.
//                 </p>
//               </motion.div>

//               {/* Feature 2 */}
//               <motion.div
//                 className="p-8 bg-white rounded-3xl shadow-xl border border-transparent hover:border-[${COLORS['minsk-100']}]"
//                 whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
//                 transition={{ type: "spring", stiffness: 300, damping: 10 }}
//               >
//                 {/* Replaced FaLightbulb with Lightbulb */}
//                 <div className="text-yellow-500 text-4xl mb-4">
//                   <Lightbulb />
//                 </div>
//                 <h3 className={`mt-4 text-xl font-semibold text-[${COLORS['minsk-900']}]`}>
//                   Mentorship & Programs
//                 </h3>
//                 <p className="mt-2 text-gray-600">
//                   Access curated mentorship (MAARG), training and accelerator programs.
//                 </p>
//               </motion.div>

//               {/* Feature 3 */}
//               <motion.div
//                 className="p-8 bg-white rounded-3xl shadow-xl border border-transparent hover:border-[${COLORS['minsk-100']}]"
//                 whileHover={{ scale: 1.05, y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
//                 transition={{ type: "spring", stiffness: 300, damping: 10 }}
//               >
//                 {/* Replaced FaPuzzlePiece with Puzzle */}
//                 <div className="text-cyan-500 text-4xl mb-4">
//                   <Puzzle />
//                 </div>
//                 <h3 className={`mt-4 text-xl font-semibold text-[${COLORS['minsk-900']}]`}>
//                   Discovery & Collaboration
//                 </h3>
//                 <p className="mt-2 text-gray-600">
//                   Find partners, co-founders, investors and co-create solutions at scale.
//                 </p>
//               </motion.div>
//             </div>
//             
//           </div>
//         </section>

//         {/* HOW IT WORKS */}
//         <section id="how" className={`py-16 bg-[${COLORS['minsk-50']}]`}>
//           <div className="max-w-6xl mx-auto px-6">
//             <h2 className={`text-4xl font-bold text-center text-[${COLORS['minsk-900']}]`}>How it works</h2>
//             <p className="text-center text-lg text-gray-600 mt-3">Simple steps to join India's fastest-growing startup network.</p>
//             <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
//               {[
//                 { title: "Register Profile", desc: "Create your profile and choose your role: founder, investor, mentor or partner." },
//                 { title: "Get Bharat-ID", desc: "Each registered participant receives a unique Bharat-ID for better discoverability." },
//                 { title: "Connect & Scale", desc: "Discover opportunities, join programs, and collaborate with the ecosystem." },
//               ].map((step, index) => (
//                 <motion.div
//                   key={index}
//                   className="p-6 text-center bg-white rounded-2xl shadow-lg border-t-4 border-[${COLORS['minsk-700']}]"
//                   initial={{ opacity: 0, y: 30 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
//                 >
//                   <div className={`mx-auto w-16 h-16 rounded-full bg-[${COLORS['minsk-100']}] flex items-center justify-center text-[${COLORS['minsk-700']}] text-2xl font-extrabold shadow-md`}>
//                     {index + 1}
//                   </div>
//                   <h4 className={`mt-6 text-xl font-bold text-[${COLORS['minsk-900']}]`}>
//                     {step.title}
//                   </h4>
//                   <p className="mt-2 text-gray-600">
//                     {step.desc}
//                   </p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* INITIATIVES */}
//         <section id="initiatives" className="py-16">
//           <div className="max-w-6xl mx-auto px-6">
//             <h2 className={`text-4xl font-bold text-center text-[${COLORS['minsk-900']}]`}>Programs & Initiatives</h2>
//             <p className="text-center text-lg text-gray-600 mt-3">National programs, sectoral challenges and regional enablement to support founders.</p>

//             <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//               <motion.article
//                 className="p-8 bg-white rounded-2xl shadow-md border-l-4 border-yellow-500"
//                 whileHover={{ scale: 1.03 }}
//               >
//                 <h3 className={`text-xl font-semibold text-[${COLORS['minsk-900']}]`}>
//                   MAARG Mentorship
//                 </h3>
//                 <p className="mt-2 text-gray-600">
//                   Mentorship and advisory for early stage founders to access expertise and build resilience.
//                 </p>
//               </motion.article>

//               <motion.article
//                 className="p-8 bg-white rounded-2xl shadow-md border-l-4 border-green-500"
//                 whileHover={{ scale: 1.03 }}
//               >
//                 <h3 className={`text-xl font-semibold text-[${COLORS['minsk-900']}]`}>
//                   Startup Mahakumbh
//                 </h3>
//                 <p className="mt-2 text-gray-600">
//                   Large-scale events that bring together startups, investors and policy makers.
//                 </p>
//               </motion.article>

//               <motion.article
//                 className="p-8 bg-white rounded-2xl shadow-md border-l-4 border-cyan-500"
//                 whileHover={{ scale: 1.03 }}
//               >
//                 <h3 className={`text-xl font-semibold text-[${COLORS['minsk-900']}]`}>
//                   Sector Challenges
//                 </h3>
//                 <p className="mt-2 text-gray-600">
//                   Problem statements and funding opportunities aligned to national priorities.
//                 </p>
//               </motion.article>
//             </div>
//           </div>
//         </section>

//         {/* IMPACT */}
//         <section className={`py-16 bg-[${COLORS['minsk-100']}]`}>
//           <div className="max-w-6xl mx-auto px-6 text-center">
//             <h2 className={`text-4xl font-bold text-[${COLORS['minsk-900']}]`}>Impact so far</h2>
//             <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
//               Connecting thousands of startups, mentors and investors across India — enabling discovery, funding and collaboration.
//             </p>

//             <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
//               <motion.div className="p-8 bg-white rounded-2xl shadow-xl" whileHover={{ scale: 1.05 }}>
//                 <div className={`text-5xl font-extrabold text-[${COLORS['minsk-700']}]`}>12k+</div>
//                 <div className="text-sm text-gray-600 mt-2 font-medium">Registered stakeholders</div>
//               </motion.div>

//               <motion.div className="p-8 bg-white rounded-2xl shadow-xl" whileHover={{ scale: 1.05 }}>
//                 <div className={`text-5xl font-extrabold text-[${COLORS['minsk-700']}]`}>4.5k+</div>
//                 <div className="text-sm text-gray-600 mt-2 font-medium">Startups discovered</div>
//               </motion.div>

//               <motion.div className="p-8 bg-white rounded-2xl shadow-xl" whileHover={{ scale: 1.05 }}>
//                 <div className={`text-5xl font-extrabold text-[${COLORS['minsk-700']}]`}>1.2k+</div>
//                 <div className="text-sm text-gray-600 mt-2 font-medium">Mentor matches</div>
//               </motion.div>
//             </div>
//           </div>
//         </section>

//         {/* CTA */}
//         <section className="py-16">
//           <div className="max-w-4xl mx-auto px-6 text-center bg-white rounded-3xl shadow-2xl p-10 border-t-8 border-[${COLORS['minsk-700']}]">
//             <h3 className={`text-3xl font-bold text-[${COLORS['minsk-900']}]`}>
//               Ready to join the Bharat Ecosystem?
//             </h3>
//             <p className="mt-3 text-lg text-gray-600">
//               Register your profile and start connecting with relevant stakeholders today.
//             </p>
//             <div className="mt-8">
//               <a
//                 href="/register"
//                 className={`inline-block bg-[${COLORS['minsk-700']}] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[${COLORS['minsk-800']}] transition duration-300 transform hover:scale-[1.02] shadow-xl shadow-[${COLORS['minsk-100']}]`}
//               >
//                 Create your Bharat-ID
//               </a>
//             </div>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default Home;



import React, { useState, useEffect, useRef } from "react";
import {
  FaUsers,
  FaLightbulb,
  FaPuzzlePiece,
} from "react-icons/fa";
import { motion } from "framer-motion";
import img from "../assets/img-1.png"

const EyeFollower = ({ eyeCenterRef, pupilAngle }) => {
    return (
        // Outer Container (The Sclera/Main Housing) - Dark Background
        // W-20 H-20 ensures the previously requested large size is maintained
        <div 
            ref={eyeCenterRef} 
            className="w-20 h-20 bg-black rounded-full flex items-center justify-center relative overflow-hidden shadow-2xl transition-transform duration-300 transform hover:scale-110"
            style={{
                // Subtle outer glow for the entire structure
                boxShadow: '0 0 20px rgba(0, 255, 255, 0.4)', 
                border: '1px solid #00FFFF50'
            }}
        >
            
            {/* Digital Iris Base (The glowing blue field, 85% of the container) */}
            <div 
                className="w-[85%] h-[85%] rounded-full absolute"
                 style={{
                    // Creates the primary blue glow effect for the digital iris
                    boxShadow: `0 0 15px #00FFFF, inset 0 0 10px #00FFFF`,
                    backgroundColor: 'rgba(0, 255, 255, 0.1)', // Light blue tint
                 }}
            >
                {/* Inner radial gradient to suggest circuitry depth/pattern */}
                <div 
                    className="w-full h-full rounded-full"
                    style={{
                        background: 'radial-gradient(circle at center, rgba(0, 255, 255, 0.4) 0%, transparent 70%)',
                    }}
                />
            </div>

            {/* Pupil container (for rotation) */}
            <div
                className="absolute w-full h-full flex items-center justify-center"
                style={{
                    // Rotate the container to point towards the cursor
                    transform: `rotate(${pupilAngle}deg)`,
                }}
            >
                {/* Pupil - Dark, centralized, but slightly offset by rotation to track cursor */}
                <div
                    // w-10 h-10 size, dark blue/black color
                    className="w-10 h-10 bg-[#000033] rounded-full absolute flex items-center justify-center" 
                    style={{
                        // Moves the pupil off center relative to the eye's rotation
                        transform: 'translateX(8px)',
                        boxShadow: '0 0 5px rgba(0, 255, 255, 0.7)' // Subtle pupil glow
                    }}
                >
                    {/* Digital Glint 1 (simulating the bright spots in the reference image) */}
                    <div className="absolute w-2 h-2 bg-cyan-400 rounded-full" style={{ top: '8px', left: '10px' }} />
                    {/* Digital Glint 2 */}
                    <div className="absolute w-1 h-1 bg-cyan-200 rounded-full" style={{ bottom: '8px', right: '12px' }} />
                </div>
            </div>
        </div>
    );
};

const Home = () => {
   const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [pupilAngle, setPupilAngle] = useState(0);
    const eyeCenterRef = useRef(null);

  useEffect(() => {
      const handleMouseMove = (event) => {
        // Throttle mouse updates for performance and smooth motion
        setMousePosition({ x: event.clientX, y: event.clientY });
      };
  
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);
  
    // 2. Angle Calculation
    useEffect(() => {
      if (eyeCenterRef.current) {
        const rect = eyeCenterRef.current.getBoundingClientRect();
        // Center of the eye element
        const center_x = rect.left + rect.width / 2;
        const center_y = rect.top + rect.height / 2;
  
        const deltaX = mousePosition.x - center_x;
        const deltaY = mousePosition.y - center_y;
  
        // Calculate the angle in radians, then convert to degrees
        const angleRad = Math.atan2(deltaY, deltaX);
        const angleDeg = angleRad * (180 / Math.PI);
        
        // We set the rotation directly.
        setPupilAngle(angleDeg);
      }
    }, [mousePosition]);

  return (
    <div
      className="min-h-screen bg-cover bg-center text-gray-900"
      style={{ 
        backgroundImage: `url(${img})` 
      }} // Web URL background image
    >
      {/* HERO */}
      <section className="pt-12 pb-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-(--color-minsk-900)">
              Empowering India’s Startup Ecosystem
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-xl">
              Bharat Ecosystem is a one-stop platform that connects entrepreneurs, investors, mentors,
              and ecosystem builders across India. Register, discover opportunities, and scale together.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a 
                href="/register"
                className="inline-block bg-(--color-minsk-700) text-white px-5 py-3 rounded-lg font-semibold shadow hover:bg-(--color-minsk-800) transition"
              >
                Register Now
              </a>
              <a
                href="#how"
                className="inline-block border border-(--color-minsk-700)] text-(--color-minsk-700) px-5 py-3 rounded-lg font-medium hover:bg-(--color-minsk-50) transition"
              >
                How it works
              </a>
            </div>
          </motion.div>

         <div className="relative order-first lg:order-last min-h-[350px] w-full"> 
        <motion.div
                        // Adjusted top position slightly for better centering of the larger eye
                        className="absolute top-[-40px] right-0 z-20 hidden md:block"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                      >
                        <EyeFollower eyeCenterRef={eyeCenterRef} pupilAngle={pupilAngle} />
                      </motion.div>
          {/* SEARCH BOX */}
          <motion.div
            className="order-first lg:order-last rounded-2xl bg-white shadow-xl p-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <h3 className="text-lg font-semibold mb-3 text-(--color-minsk-900)">
              Find startups, mentors & investors
            </h3>
            <form className="grid grid-cols-1 gap-3">
              <input
                className="border border-gray-200 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-(--color-minsk-500)"
                placeholder="Search startups, mentors, investors..."
              />
              <div className="flex gap-2">
                <select className="flex-1 border border-gray-200 rounded-lg px-4 py-3">
                  <option>All categories</option>
                  <option>Startups</option>
                  <option>Investors</option>
                  <option>Mentors</option>
                  <option>Programs</option>
                </select>
                <button className="bg-(--color-minsk-700) text-white px-5 rounded-lg">
                  Search
                </button>
              </div>
              <p className="text-xs text-gray-500">
                Join the registry to claim your Bharat-ID and get a personalized dashboard.
              </p>
            </form>
          </motion.div>
          </div> 
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-(--color-minsk-900)">What we do</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            We provide a centralized registry, discovery tools, mentorship and programs that amplify startup growth across India.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              className="p-6 bg-white rounded-2xl shadow hover:shadow"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-(--color-minsk-600) text-3xl"><FaUsers /></div>
              <h3 className="mt-4 font-semibold">Central Registry</h3>
              <p className="mt-2 text-gray-600">A unified database of founders, investors, mentors and ecosystem builders.</p>
            </motion.div>

            <motion.div
              className="p-6 bg-white rounded-2xl shadow hover:shadow"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-(--color-my-sin-600) text-3xl"><FaLightbulb /></div>
              <h3 className="mt-4 font-semibold">Mentorship & Programs</h3>
              <p className="mt-2 text-gray-600">Access curated mentorship (MAARG), training and accelerator programs.</p>
            </motion.div>

            <motion.div
              className="p-6 bg-white rounded-2xl shadow hover:shadow"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-(--color-shakespeare-500) text-3xl"><FaPuzzlePiece /></div>
              <h3 className="mt-4 font-semibold">Discovery & Collaboration</h3>
              <p className="mt-2 text-gray-600">Find partners, co-founders, investors and co-create solutions at scale.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-12 bg-linear-to-b from-white to-(--color-minsk-50)">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-(--color-minsk-900)">How it works</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((num, index) => (
              <motion.div
                key={index}
                className="p-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3 }}
              >
                <div className="mx-auto w-14 h-14 rounded-full bg-[var(--color-minsk-100)] flex items-center justify-center text-[var(--color-minsk-700)] font-bold">
                  {num}
                </div>
                <h4 className="mt-4 font-semibold">
                  {num === 1 ? "Register" : num === 2 ? "Get Bharat-ID" : "Connect & Scale"}
                </h4>
                <p className="mt-2 text-gray-600">
                  {num === 1 &&
                    "Create your profile and choose your role: founder, investor, mentor or partner."}
                  {num === 2 &&
                    "Each registered participant receives a unique Bharat-ID for better discoverability."}
                  {num === 3 &&
                    "Discover opportunities, join programs, and collaborate with the ecosystem."}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INITIATIVES */}
      <section id="initiatives" className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-[var(--color-minsk-900)]">Programs & Initiatives</h2>
          <p className="text-center text-gray-600 mt-3">National programs, sectoral challenges and regional enablement to support founders.</p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.article
              className="p-6 bg-white rounded-2xl shadow"
              whileHover={{ scale: 1.03 }}
            >
              <h3 className="font-semibold">MAARG Mentorship</h3>
              <p className="mt-2 text-gray-600">Mentorship and advisory for early stage founders to access expertise and build resilience.</p>
            </motion.article>

            <motion.article
              className="p-6 bg-white rounded-2xl shadow"
              whileHover={{ scale: 1.03 }}
            >
              <h3 className="font-semibold">Startup Mahakumbh</h3>
              <p className="mt-2 text-gray-600">Large-scale events that bring together startups, investors and policy makers.</p>
            </motion.article>

            <motion.article
              className="p-6 bg-white rounded-2xl shadow"
              whileHover={{ scale: 1.03 }}
            >
              <h3 className="font-semibold">Sector Challenges</h3>
              <p className="mt-2 text-gray-600">Problem statements and funding opportunities aligned to national priorities.</p>
            </motion.article>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="py-12 bg-[var(--color-minsk-100)]">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-[var(--color-minsk-900)]">Impact so far</h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Connecting thousands of startups, mentors and investors across India — enabling discovery, funding and collaboration.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <motion.div className="p-6 bg-white rounded-2xl shadow" whileHover={{ scale: 1.05 }}>
              <div className="text-3xl font-bold text-[var(--color-minsk-700)]">12k+</div>
              <div className="text-sm text-gray-600 mt-1">Registered stakeholders</div>
            </motion.div>

            <motion.div className="p-6 bg-white rounded-2xl shadow" whileHover={{ scale: 1.05 }}>
              <div className="text-3xl font-bold text-[var(--color-minsk-700)]">4.5k+</div>
              <div className="text-sm text-gray-600 mt-1">Startups discovered</div>
            </motion.div>

            <motion.div className="p-6 bg-white rounded-2xl shadow" whileHover={{ scale: 1.05 }}>
              <div className="text-3xl font-bold text-[var(--color-minsk-700)]">1.2k+</div>
              <div className="text-sm text-gray-600 mt-1">Mentor matches</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-6 text-center bg-white rounded-2xl shadow p-10">
          <h3 className="text-2xl font-bold text-[var(--color-minsk-900)]">Ready to join the Bharat Ecosystem?</h3>
          <p className="mt-3 text-gray-600">Register your profile and start connecting with relevant stakeholders.</p>
          <div className="mt-6">
            <a
              href="/register"
              className="inline-block bg-[var(--color-minsk-700)] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[var(--color-minsk-800)] transition"
            >
              Create your Bharat-ID
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;