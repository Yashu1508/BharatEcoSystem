import React from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  Briefcase,
} from "lucide-react";

// --- CSS Variables Defined ---
const COLORS = {
  // Minsk (Primary Blue/Indigo)
  primary: 'var(--color-minsk-600)', // Base color for buttons, icons, links
  primaryHover: 'var(--color-minsk-700)',
  primaryLight: 'var(--color-minsk-50)',
  primaryBorder: 'var(--color-minsk-100)',
  primaryShadow: 'var(--color-minsk-300)',
  heading: 'var(--color-minsk-900)', // Dark blue for all titles, labels

  // Japonica (Secondary/Accent Pink/Beige)
  secondary: 'var(--color-japonica-500)',
  secondaryLight: 'var(--color-japonica-50)', // Used for page background
  textSoft: 'var(--color-japonica-800)', // Used for warmer descriptive text (page subtitle)
  textBody: 'var(--color-japonica-700)', // Softer text color for descriptions
  
  // New additions for text
  accent: 'var(--color-my-sin-500)', // Bright yellow/orange for key highlights (phone/hours)
};


// The main application component that serves the entire page
const Contact = () => {

  const Card = ({ icon: Icon, title, description, content, href }) => (
    <motion.div 
      className="p-8 bg-white shadow-2xl rounded-3xl border border-gray-100 
                 transition duration-300 transform hover:-translate-y-1"
      // Custom hover shadow color (Minsk based)
      style={{ '--tw-shadow-color': COLORS.primaryShadow, boxShadow: 'var(--tw-shadow-color) 0 10px 15px -3px, rgba(0,0,0,0.05) 0 4px 6px -2px' }}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-start gap-4 mb-4">
        <div 
          className="p-3 rounded-full border-2" 
          style={{ backgroundColor: COLORS.primaryLight, borderColor: COLORS.primaryBorder }}
        >
          <Icon className="w-6 h-6" style={{ color: COLORS.primary }} />
        </div>
        {/* Card Title uses heading color */}
        <h2 className="text-2xl font-bold mt-0.5" style={{ color: COLORS.heading }}>{title}</h2>
      </div>
      {/* Description text uses the new softer textBody color */}
      <p className="mb-4 text-base" style={{ color: COLORS.textBody }}>{description}</p>
      {href ? (
        <a
          href={href}
          className="font-semibold hover:text-indigo-800 transition duration-200"
          style={{ color: COLORS.primary }}
        >
          {content}
        </a>
      ) : (
        // Non-link content (Phone/Hours) uses the vibrant accent color
        <p className="font-bold text-lg" style={{ color: COLORS.accent }}>{content}</p>
      )}
    </motion.div>
  );

  return (
    // Apply secondaryLight (Japonica-50) for the soft background
    <div className="min-h-screen pt-16 pb-24 px-4 md:px-8 lg:px-16 font-sans" style={{ backgroundColor: COLORS.secondaryLight }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 lg:mb-24"
        >
          <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: COLORS.primary }}>
            Get in Touch
          </p>
          {/* Main heading uses heading color (Minsk-900) */}
          <h1 className="text-6xl font-extrabold leading-tight" style={{ color: COLORS.heading }}>
            Connect with Innovation
          </h1>
          {/* Apply textSoft (Japonica-800) for warmer descriptive text */}
          <p className="text-xl max-w-3xl mx-auto mt-4" style={{ color: COLORS.textSoft }}>
            We're here to answer your questions, explore collaborations, and support your journey.
          </p>
        </motion.div>

        {/* Main Content Grid: Cards & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Contact Cards */}
          <div className="space-y-8">
            
            
            <Card
              icon={Mail}
              title="Email Support"
              description="Reach out for technical support, partnership inquiries, or general questions."
              content="support@bharatecosystem.com"
              href="mailto:support@bharatecosystem.com"
            />

            <Card
              icon={Briefcase}
              title="Office Address"
              description="Visit our headquarters in the vibrant capital region."
              content={
                <>
                  123 Startup Street, 
                  <br /> 
                  Innovation City, New Delhi, India
                </>
              }
              // Updated map link placeholder for New Delhi
              href="https://maps.app.goo.gl/NewDelhiHeadquarters" 
            />
            
            <Card
              icon={Phone}
              title="Dedicated Line"
              description="Speak directly to a team member during working hours."
              content="+91 98765 43210 (Call / WhatsApp)"
            />

            <Card
              icon={Clock}
              title="Working Hours"
              description="Our dedicated team is available to assist you."
              content="Mon – Sat, 9:00 AM – 6:00 PM IST"
            />
            
          </div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white p-10 lg:p-12 shadow-2xl rounded-3xl border border-gray-100 h-fit sticky top-10"
          >
            {/* Form title uses heading color */}
            <h2 className="text-3xl font-bold mb-8" style={{ color: COLORS.heading }}>
              Send Us a Message
            </h2>

            <form className="space-y-6">
              {/* Name Input */}
              <div>
                {/* Label uses heading color */}
                <label htmlFor="name" className="block text-sm font-medium mb-1" style={{ color: COLORS.heading }}>Your Name</label>
                <input
                  type="text"
                  id="name"
                  // Using style to apply custom focus color
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 transition duration-150 shadow-sm"
                  style={{ '--tw-ring-color': COLORS.primary, borderColor: 'var(--tw-ring-color)' }}
                  placeholder="Enter your full name"
                />
              </div>

              {/* Email Input */}
              <div>
                {/* Label uses heading color */}
                <label htmlFor="email" className="block text-sm font-medium mb-1" style={{ color: COLORS.heading }}>Email Address</label>
                <input
                  type="email"
                  id="email"
                  // Using style to apply custom focus color
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 transition duration-150 shadow-sm"
                  style={{ '--tw-ring-color': COLORS.primary, borderColor: 'var(--tw-ring-color)' }}
                  placeholder="you@example.com"
                />
              </div>

              {/* Subject Input */}
              <div>
                {/* Label uses heading color */}
                <label htmlFor="subject" className="block text-sm font-medium mb-1" style={{ color: COLORS.heading }}>Subject</label>
                <input
                  type="text"
                  id="subject"
                  // Using style to apply custom focus color
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 transition duration-150 shadow-sm"
                  style={{ '--tw-ring-color': COLORS.primary, borderColor: 'var(--tw-ring-color)' }}
                  placeholder="I have a question about..."
                />
              </div>

              {/* Message Textarea */}
              <div>
                {/* Label uses heading color */}
                <label htmlFor="message" className="block text-sm font-medium mb-1" style={{ color: COLORS.heading }}>Message</label>
                <textarea
                  id="message"
                  rows={6}
                  // Using style to apply custom focus color
                  className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 transition duration-150 shadow-sm"
                  style={{ '--tw-ring-color': COLORS.primary, borderColor: 'var(--tw-ring-color)' }}
                  placeholder="Write your detailed message here..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 text-white font-bold text-lg rounded-xl flex items-center justify-center gap-3 
                           transition duration-300 shadow-lg transform hover:scale-[1.01]"
                // Applying custom background and hover background styles
                style={{ 
                  backgroundColor: COLORS.primary, 
                  '--tw-shadow-color': COLORS.primaryShadow,
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = COLORS.primaryHover}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = COLORS.primary}
              >
                <Send className="w-5 h-5" />
                Submit Inquiry
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 lg:mt-24 shadow-2xl rounded-3xl overflow-hidden border border-gray-200"
        >
          <iframe
            title="location-map"
            width="100%"
            height="450"
            className="w-full h-96"
            // UPDATED MAP SOURCE: Now points to a specific coordinate with a marker pin (red arrow equivalent)
            // Location simulated near a commercial area in New Delhi for the "Startup Street" address.
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.743432742491!2d77.24765902434078!3d28.55050099497746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd1733333333%3A0x1111111111111111!2s123%20Startup%20Street!5e0!3m2!1sen!2sin!4v1702711111112!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
};

// Renaming export to App for single-file mandate
export default Contact;