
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