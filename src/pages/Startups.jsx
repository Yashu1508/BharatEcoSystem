// import React, { useState, useEffect, useCallback } from "react";
// import { initializeApp } from "firebase/app";
// import {
//   getAuth,
//   signInAnonymously,
//   signInWithCustomToken,
//   onAuthStateChanged,
// } from "firebase/auth";
// import {
//   getFirestore,
//   collection,
//   addDoc,
//   serverTimestamp,
//   setLogLevel,
// } from "firebase/firestore";

// // --- Global Variables ---
// const appId =
//   typeof __app_id !== "undefined" ? __app_id : "default-startup-app-id";
// const firebaseConfig =
//   typeof __firebase_config !== "undefined" ? JSON.parse(__firebase_config) : {};
// const initialAuthToken =
//   typeof __initial_auth_token !== "undefined" ? __initial_auth_token : null;

// // Icons
// const CheckCircle = (props) => (
//   <svg
//     {...props}
//     xmlns="http://www.w3.org/2000/svg"
//     width="24"
//     height="24"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M22 11.08V12a10 10 0 1 1-5.6-8.24" />
//     <path d="m9 11 3 3L22 4" />
//   </svg>
// );
// const Loader = (props) => (
//   <svg
//     {...props}
//     xmlns="http://www.w3.org/2000/svg"
//     width="24"
//     height="24"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//   >
//     <path d="M12 2v4" />
//     <path d="m18 6 2-2" />
//     <path d="M22 12h-4" />
//     <path d="m18 18 2 2" />
//     <path d="M12 22v-4" />
//     <path d="m6 18-2 2" />
//     <path d="M4 12h4" />
//     <path d="m6 6-2-2" />
//   </svg>
// );

// // Validation Hook
// const useValidation = (formData, step) => {
//   const isStepValid = (s) => {
//     switch (s) {
//       case 1:
//         return (
//           formData.name.trim() !== "" &&
//           formData.tagline.trim() !== "" &&
//           formData.incorporationDate.trim() !== ""
//         );
//       case 2:
//         return (
//           formData.category.trim() !== "" &&
//           formData.targetCustomer.trim() !== ""
//         );
//       case 3:
//         return (
//           formData.description.trim() !== "" &&
//           formData.stage.trim() !== "" &&
//           formData.teamSize.trim() !== ""
//         );
//       case 4:
//         return formData.email.trim() !== "" && formData.location.trim() !== "";
//       case 5:
//         return (
//           formData.founder.trim() !== "" && formData.founderTitle.trim() !== ""
//         );
//       default:
//         return false;
//     }
//   };
//   return isStepValid(step);
// };

// // Success Modal
// const SuccessModal = ({ show, onClose, startupName, userId }) => {
//   if (!show) return null;
//   return (
//     <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center p-4 z-50">
//       <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md text-center transform transition-all duration-300 scale-100">
//         <CheckCircle className="w-16 h-16 mx-auto text-emerald-500 mb-4 animate-bounce" />
//         <h2 className="text-2xl font-bold text-gray-800 mb-2">
//           Submission Successful!
//         </h2>
//         <p className="text-gray-600 mb-4">
//           Thank you for submitting <strong>{startupName}</strong> to the
//           ecosystem. We'll review the details shortly.
//         </p>
//         <p className="text-sm text-gray-500 mb-6 border-t pt-4">
//           Your User ID:{" "}
//           <span className="font-mono text-xs text-indigo-600 break-all">
//             {userId}
//           </span>
//         </p>
//         <button
//           onClick={onClose}
//           className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
//         >
//           Close
//         </button>
//       </div>
//     </div>
//   );
// };

// // Main Form Component
// const StartupForm = () => {
//   const [db, setDb] = useState(null);
//   const [auth, setAuth] = useState(null);
//   const [userId, setUserId] = useState(null);
//   const [isAuthReady, setIsAuthReady] = useState(false);

//   const [step, setStep] = useState(1);
//   const [formData, setFormData] = useState({
//     name: "",
//     tagline: "",
//     incorporationDate: "",
//     category: "",
//     marketSize: "",
//     targetCustomer: "",
//     description: "",
//     stage: "",
//     teamSize: "",
//     website: "",
//     email: "",
//     location: "",
//     founder: "",
//     founderTitle: "",
//     founderLinkedIn: "",
//   });

//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [showSuccess, setShowSuccess] = useState(false);

//   const isCurrentStepValid = useValidation(formData, step);

//   // Firebase Initialization
//   useEffect(() => {
//     if (!firebaseConfig || !firebaseConfig.apiKey) {
//       console.error("Firebase config is missing.");
//       setIsAuthReady(true);
//       return;
//     }
//     try {
//       setLogLevel("debug");
//       const app = initializeApp(firebaseConfig);
//       setDb(getFirestore(app));
//       const firebaseAuth = getAuth(app);
//       setAuth(firebaseAuth);

//       const unsubscribe = onAuthStateChanged(firebaseAuth, (user) => {
//         if (user) setUserId(user.uid);
//         else
//           signInAnonymously(firebaseAuth)
//             .then((u) => setUserId(u.user.uid))
//             .catch(console.error);
//         setIsAuthReady(true);
//       });

//       if (initialAuthToken)
//         signInWithCustomToken(firebaseAuth, initialAuthToken).catch(
//           console.error
//         );
//       return () => unsubscribe();
//     } catch (e) {
//       console.error("Firebase Initialization Error:", e);
//       setError("Failed to initialize the application.");
//       setIsAuthReady(true);
//     }
//   }, []);

//   // Handlers
//   const handleChange = useCallback((e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   }, []);
//   const nextStep = () => setStep((prev) => Math.min(prev + 1, 5));
//   const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));
//   const resetForm = () => {
//     setFormData({
//       name: "",
//       tagline: "",
//       incorporationDate: "",
//       category: "",
//       marketSize: "",
//       targetCustomer: "",
//       description: "",
//       stage: "",
//       teamSize: "",
//       website: "",
//       email: "",
//       location: "",
//       founder: "",
//       founderTitle: "",
//       founderLinkedIn: "",
//     });
//     setStep(1);
//   };
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!isCurrentStepValid) {
//       setError("Please fill in all required fields on this final step.");
//       setTimeout(() => setError(null), 3000);
//       return;
//     }
//     if (!db || !userId) {
//       setError("Database connection is not ready.");
//       return;
//     }
//     setIsLoading(true);
//     setError(null);
//     const startupsCollectionRef = collection(
//       db,
//       `artifacts/${appId}/public/data/startups`
//     );
//     try {
//       await addDoc(startupsCollectionRef, {
//         ...formData,
//         submittedBy: userId,
//         status: "Pending Review",
//         timestamp: serverTimestamp(),
//       });
//       setShowSuccess(true);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to submit the startup.");
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   const handleModalClose = () => {
//     setShowSuccess(false);
//     resetForm();
//   };

//   // Input Components
//   const InputField = ({
//     label,
//     name,
//     type = "text",
//     placeholder,
//     required,
//     min,
//   }) => (
//     <div className="flex flex-col mb-4">
//       <label className="mb-2 font-semibold text-gray-700 flex items-center">
//         {label}
//         {required && <span className="text-red-500 ml-1">*</span>}
//       </label>

//       {type === "textarea" ? (
//         <textarea
//           name={name}
//           value={formData[name]}
//           onChange={handleChange}
//           rows={3}
//           placeholder={placeholder}
//           required={required}
//           autoComplete="new-password"
//           className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 shadow-sm"
//         />
//       ) : (
//         <input
//           type={type}
//           name={name}
//           value={formData[name]}
//           onChange={handleChange}
//           placeholder={placeholder}
//           required={required}
//           min={min}
//           autoComplete="new-password"
//           className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 shadow-sm"
//         />
//       )}
//     </div>
//   );

//   const SelectField = ({ label, name, required, options }) => (
//     <div className="flex flex-col mb-4">
//       <label className="mb-2 font-semibold text-gray-700 flex items-center">
//         {label}
//         {required && <span className="text-red-500 ml-1">*</span>}
//       </label>

//       <select
//         name={name}
//         value={formData[name]}
//         onChange={handleChange}
//         required={required}
//         autoComplete="new-password"
//         className="p-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 shadow-sm appearance-none"
//       >
//         <option value="" disabled>
//           Select an option
//         </option>
//         {options.map((o, i) => (
//           <option key={i} value={o.value}>
//             {o.label}
//           </option>
//         ))}
//       </select>
//     </div>
//   );

//   // Step Content Renderer (fixes typing issue)
//   // Step Content Renderer (fixes typing issue)
//   const renderStepContent = () => {
//     switch (step) {
//       case 1:
//         return (
//           <>
//             <InputField
//               label="Startup Name"
//               name="name"
//               required
//               placeholder="e.g., Innovate Solutions Pvt Ltd"
//             />
//             <InputField
//               label="Tagline / One-liner"
//               name="tagline"
//               required
//               placeholder="Short catchy description"
//             />
//             <InputField
//               label="Date of Incorporation"
//               name="incorporationDate"
//               type="date"
//               required
//             />
//           </>
//         );

//       case 2:
//         return (
//           <>
//             <InputField
//               label="Primary Industry Category"
//               name="category"
//               required
//               placeholder="e.g., FinTech"
//             />
//             <InputField
//               label="Target Customer Profile"
//               name="targetCustomer"
//               type="textarea"
//               required
//               placeholder="Describe your ideal customer"
//             />
//             <InputField
//               label="Estimated Market Size (Optional)"
//               name="marketSize"
//               placeholder="e.g., $10 Billion"
//             />
//           </>
//         );

//       case 3:
//         return (
//           <>
//             <InputField
//               label="Startup Description"
//               name="description"
//               type="textarea"
//               required
//               placeholder="Problem & solution"
//             />
//             <SelectField
//               label="Funding Stage"
//               name="stage"
//               required
//               options={[
//                 { label: "Idea/Pre-Product", value: "Idea" },
//                 { label: "Pre-Seed", value: "Pre-Seed" },
//                 { label: "Seed Round", value: "Seed" },
//                 { label: "Series A or Later", value: "SeriesA" },
//                 { label: "Acquired/Public", value: "Mature" },
//               ]}
//             />
//             <InputField
//               label="Current Team Size"
//               name="teamSize"
//               type="number"
//               required
//               min="1"
//               placeholder="e.g., 5"
//             />
//           </>
//         );

//       case 4:
//         return (
//           <>
//             <InputField
//               label="Company Website/Pitch Deck URL (Optional)"
//               name="website"
//               type="url"
//               placeholder="https://yourwebsite.com"
//             />
//             <InputField
//               label="Official Contact Email"
//               name="email"
//               type="email"
//               required
//               placeholder="contact@company.com"
//             />
//             <InputField
//               label="City and State of Operation"
//               name="location"
//               required
//               placeholder="e.g., Bangalore, Karnataka"
//             />
//           </>
//         );

//       case 5:
//         return (
//           <>
//             <InputField
//               label="Primary Founder's Name"
//               name="founder"
//               required
//               placeholder="Full Name"
//             />
//             <InputField
//               label="Founder's Title"
//               name="founderTitle"
//               required
//               placeholder="e.g., CEO, CTO"
//             />
//             <InputField
//               label="Founder's LinkedIn URL (Optional)"
//               name="founderLinkedIn"
//               type="url"
//               placeholder="https://linkedin.com/in/foundername"
//             />
//           </>
//         );

//       default:
//         return null;
//     }
//   };

//   if (!isAuthReady)
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="flex items-center text-lg font-medium text-indigo-600">
//           <Loader className="animate-spin w-6 h-6 mr-3" />
//           Setting up secure connection...
//         </div>
//       </div>
//     );

//   return (
//     <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 flex flex-col items-center font-sans">
//       <SuccessModal
//         show={showSuccess}
//         onClose={handleModalClose}
//         startupName={formData.name}
//         userId={userId}
//       />

//       <div className="w-full max-w-2xl">
//         <h1 className="text-4xl font-extrabold text-indigo-900 text-center mb-2">
//           Ecosystem Submission
//         </h1>
//         <p className="text-center text-gray-600 max-w-xl mb-10 mx-auto">
//           Share your startup journey in five quick steps. All data is saved
//           securely to a public Firestore collection.
//         </p>
//       </div>

//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-2xl bg-white p-6 sm:p-10 rounded-xl shadow-2xl border border-gray-100"
//       >
//         {/* Step Indicators */}
//         <div className="flex justify-between items-center mb-10 relative">
//           <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -z-10 mx-6" />
//           {[1, 2, 3, 4, 5].map((s) => (
//             <div key={s} className="flex flex-col items-center relative z-10">
//               <div
//                 className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-white transition duration-300 ease-in-out shadow-md
//                 ${
//                   step === s
//                     ? "bg-indigo-600 ring-4 ring-indigo-300"
//                     : step > s
//                     ? "bg-emerald-500"
//                     : "bg-gray-400 hover:bg-gray-500"
//                 }`}
//               >
//                 {step > s ? <CheckCircle className="w-5 h-5" /> : s}
//               </div>
//               <span
//                 className={`text-xs mt-2 transition ${
//                   step === s ? "text-indigo-600 font-semibold" : "text-gray-500"
//                 }`}
//               >
//                 Step {s}
//               </span>
//             </div>
//           ))}
//         </div>

//         <div className="min-h-[450px] transition-opacity duration-300">
//           {renderStepContent()}
//         </div>

//         {error && (
//           <div className="p-3 mb-4 rounded-lg text-sm font-medium bg-red-100 text-red-700">
//             {error}
//           </div>
//         )}

//         <div className="flex justify-between mt-8 pt-4 border-t border-gray-100">
//           {step > 1 ? (
//             <button
//               type="button"
//               onClick={prevStep}
//               className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition shadow-md"
//             >
//               ← Back
//             </button>
//           ) : (
//             <div />
//           )}

//           {step < 5 ? (
//             <button
//               type="button"
//               onClick={nextStep}
//               disabled={!isCurrentStepValid}
//               className={`px-6 py-2 rounded-lg text-white font-medium transition shadow-md ${
//                 isCurrentStepValid
//                   ? "bg-indigo-600 hover:bg-indigo-700"
//                   : "bg-indigo-400 cursor-not-allowed"
//               }`}
//             >
//               Next →
//             </button>
//           ) : (
//             <button
//               type="submit"
//               disabled={isLoading || !isCurrentStepValid}
//               className={`px-6 py-2 rounded-lg text-white font-medium transition shadow-md flex items-center justify-center ${
//                 isLoading || !isCurrentStepValid
//                   ? "bg-emerald-400 cursor-not-allowed"
//                   : "bg-emerald-600 hover:bg-emerald-700"
//               }`}
//             >
//               {isLoading ? (
//                 <>
//                   <Loader className="animate-spin w-5 h-5 mr-2" />
//                   Submitting...
//                 </>
//               ) : (
//                 "Submit Startup"
//               )}
//             </button>
//           )}
//         </div>
//       </form>

//       <div className="mt-4 text-xs text-gray-400">
//         Current User ID:{" "}
//         <span className="font-mono">{userId || "Waiting for auth..."}</span>
//       </div>
//     </div>
//   );
// };

// export default StartupForm;


import React, { useState, useEffect, useCallback } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  setLogLevel,
} from "firebase/firestore";

// --- Global Variables ---
const appId =
  typeof __app_id !== "undefined" ? __app_id : "default-startup-app-id";
const firebaseConfig =
  typeof __firebase_config !== "undefined" ? JSON.parse(__firebase_config) : {};
const initialAuthToken =
  typeof __initial_auth_token !== "undefined" ? __initial_auth_token : null;

// Icons
const CheckCircle = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 11.08V12a10 10 0 1 1-5.6-8.24" />
    <path d="m9 11 3 3L22 4" />
  </svg>
);
const Loader = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2v4" />
    <path d="m18 6 2-2" />
    <path d="M22 12h-4" />
    <path d="m18 18 2 2" />
    <path d="M12 22v-4" />
    <path d="m6 18-2 2" />
    <path d="M4 12h4" />
    <path d="m6 6-2-2" />
  </svg>
);

// -----------------------------
// Input components (moved out)
// -----------------------------
const InputField = React.memo(function InputField({
  label,
  name,
  type = "text",
  placeholder,
  required,
  min,
  formData,
  onChange,
}) {
  return (
    <div className="flex flex-col mb-4">
      <label className="mb-2 font-semibold text-gray-700 flex items-center">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {type === "textarea" ? (
        <textarea
          name={name}
          value={formData[name]}
          onChange={onChange}
          rows={3}
          placeholder={placeholder}
          required={required}
          autoComplete="new-password"
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 shadow-sm"
        />
      ) : (
        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          min={min}
          autoComplete="new-password"
          className="p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 shadow-sm"
        />
      )}
    </div>
  );
});

const SelectField = React.memo(function SelectField({
  label,
  name,
  required,
  options,
  formData,
  onChange,
}) {
  return (
    <div className="flex flex-col mb-4">
      <label className="mb-2 font-semibold text-gray-700 flex items-center">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <select
        name={name}
        value={formData[name]}
        onChange={onChange}
        required={required}
        autoComplete="new-password"
        className="p-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 shadow-sm appearance-none"
      >
        <option value="" disabled>
          Select an option
        </option>
        {options.map((o, i) => (
          <option key={i} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
});

// Validation Hook
const useValidation = (formData, step) => {
  const isStepValid = (s) => {
    switch (s) {
      case 1:
        return (
          formData.name.trim() !== "" &&
          formData.tagline.trim() !== "" &&
          formData.incorporationDate.trim() !== ""
        );
      case 2:
        return (
          formData.category.trim() !== "" &&
          formData.targetCustomer.trim() !== ""
        );
      case 3:
        return (
          formData.description.trim() !== "" &&
          formData.stage.trim() !== "" &&
          formData.teamSize.trim() !== ""
        );
      case 4:
        return formData.email.trim() !== "" && formData.location.trim() !== "";
      case 5:
        return (
          formData.founder.trim() !== "" && formData.founderTitle.trim() !== ""
        );
      default:
        return false;
    }
  };
  return isStepValid(step);
};

// Success Modal
const SuccessModal = ({ show, onClose, startupName, userId }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md text-center transform transition-all duration-300 scale-100">
        <CheckCircle className="w-16 h-16 mx-auto text-emerald-500 mb-4 animate-bounce" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Submission Successful!
        </h2>
        <p className="text-gray-600 mb-4">
          Thank you for submitting <strong>{startupName}</strong> to the
          ecosystem. We'll review the details shortly.
        </p>
        <p className="text-sm text-gray-500 mb-6 border-t pt-4">
          Your User ID:{" "}
          <span className="font-mono text-xs text-indigo-600 break-all">
            {userId}
          </span>
        </p>
        <button
          onClick={onClose}
          className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

// Main Form Component
const StartupForm = () => {
  const [db, setDb] = useState(null);
  const [auth, setAuth] = useState(null);
  const [userId, setUserId] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    tagline: "",
    incorporationDate: "",
    category: "",
    marketSize: "",
    targetCustomer: "",
    description: "",
    stage: "",
    teamSize: "",
    website: "",
    email: "",
    location: "",
    founder: "",
    founderTitle: "",
    founderLinkedIn: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  const isCurrentStepValid = useValidation(formData, step);

  // Firebase Initialization
  useEffect(() => {
    if (!firebaseConfig || !firebaseConfig.apiKey) {
      console.error("Firebase config is missing.");
      setIsAuthReady(true);
      return;
    }
    try {
      setLogLevel("debug");
      const app = initializeApp(firebaseConfig);
      setDb(getFirestore(app));
      const firebaseAuth = getAuth(app);
      setAuth(firebaseAuth);

      const unsubscribe = onAuthStateChanged(firebaseAuth, (user) => {
        if (user) setUserId(user.uid);
        else
          signInAnonymously(firebaseAuth)
            .then((u) => setUserId(u.user.uid))
            .catch(console.error);
        setIsAuthReady(true);
      });

      if (initialAuthToken)
        signInWithCustomToken(firebaseAuth, initialAuthToken).catch(
          console.error
        );
      return () => unsubscribe();
    } catch (e) {
      console.error("Firebase Initialization Error:", e);
      setError("Failed to initialize the application.");
      setIsAuthReady(true);
    }
  }, []);

  // Handlers
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);
  const nextStep = () => setStep((prev) => Math.min(prev + 1, 5));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));
  const resetForm = () => {
    setFormData({
      name: "",
      tagline: "",
      incorporationDate: "",
      category: "",
      marketSize: "",
      targetCustomer: "",
      description: "",
      stage: "",
      teamSize: "",
      website: "",
      email: "",
      location: "",
      founder: "",
      founderTitle: "",
      founderLinkedIn: "",
    });
    setStep(1);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isCurrentStepValid) {
      setError("Please fill in all required fields on this final step.");
      setTimeout(() => setError(null), 3000);
      return;
    }
    if (!db || !userId) {
      setError("Database connection is not ready.");
      return;
    }
    setIsLoading(true);
    setError(null);
    const startupsCollectionRef = collection(
      db,
      `artifacts/${appId}/public/data/startups`
    );
    try {
      await addDoc(startupsCollectionRef, {
        ...formData,
        submittedBy: userId,
        status: "Pending Review",
        timestamp: serverTimestamp(),
      });
      setShowSuccess(true);
    } catch (err) {
      console.error(err);
      setError("Failed to submit the startup.");
    } finally {
      setIsLoading(false);
    }
  };
  const handleModalClose = () => {
    setShowSuccess(false);
    resetForm();
  };

  // Step Content Renderer
  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <>
            <InputField
              label="Startup Name"
              name="name"
              required
              placeholder="e.g., Innovate Solutions Pvt Ltd"
              formData={formData}
              onChange={handleChange}
            />
            <InputField
              label="Tagline / One-liner"
              name="tagline"
              required
              placeholder="Short catchy description"
              formData={formData}
              onChange={handleChange}
            />
            <InputField
              label="Date of Incorporation"
              name="incorporationDate"
              type="date"
              required
              formData={formData}
              onChange={handleChange}
            />
          </>
        );

      case 2:
        return (
          <>
            <InputField
              label="Primary Industry Category"
              name="category"
              required
              placeholder="e.g., FinTech"
              formData={formData}
              onChange={handleChange}
            />
            <InputField
              label="Target Customer Profile"
              name="targetCustomer"
              type="textarea"
              required
              placeholder="Describe your ideal customer"
              formData={formData}
              onChange={handleChange}
            />
            <InputField
              label="Estimated Market Size (Optional)"
              name="marketSize"
              placeholder="e.g., $10 Billion"
              formData={formData}
              onChange={handleChange}
            />
          </>
        );

      case 3:
        return (
          <>
            <InputField
              label="Startup Description"
              name="description"
              type="textarea"
              required
              placeholder="Problem & solution"
              formData={formData}
              onChange={handleChange}
            />
            <SelectField
              label="Funding Stage"
              name="stage"
              required
              options={[
                { label: "Idea/Pre-Product", value: "Idea" },
                { label: "Pre-Seed", value: "Pre-Seed" },
                { label: "Seed Round", value: "Seed" },
                { label: "Series A or Later", value: "SeriesA" },
                { label: "Acquired/Public", value: "Mature" },
              ]}
              formData={formData}
              onChange={handleChange}
            />
            <InputField
              label="Current Team Size"
              name="teamSize"
              type="number"
              required
              min="1"
              placeholder="e.g., 5"
              formData={formData}
              onChange={handleChange}
            />
          </>
        );

      case 4:
        return (
          <>
            <InputField
              label="Company Website/Pitch Deck URL (Optional)"
              name="website"
              type="url"
              placeholder="https://yourwebsite.com"
              formData={formData}
              onChange={handleChange}
            />
            <InputField
              label="Official Contact Email"
              name="email"
              type="email"
              required
              placeholder="contact@company.com"
              formData={formData}
              onChange={handleChange}
            />
            <InputField
              label="City and State of Operation"
              name="location"
              required
              placeholder="e.g., Bangalore, Karnataka"
              formData={formData}
              onChange={handleChange}
            />
          </>
        );

      case 5:
        return (
          <>
            <InputField
              label="Primary Founder's Name"
              name="founder"
              required
              placeholder="Full Name"
              formData={formData}
              onChange={handleChange}
            />
            <InputField
              label="Founder's Title"
              name="founderTitle"
              required
              placeholder="e.g., CEO, CTO"
              formData={formData}
              onChange={handleChange}
            />
            <InputField
              label="Founder's LinkedIn URL (Optional)"
              name="founderLinkedIn"
              type="url"
              placeholder="https://linkedin.com/in/foundername"
              formData={formData}
              onChange={handleChange}
            />
          </>
        );

      default:
        return null;
    }
  };

  if (!isAuthReady)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex items-center text-lg font-medium text-indigo-600">
          <Loader className="animate-spin w-6 h-6 mr-3" />
          Setting up secure connection...
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 flex flex-col items-center font-sans">
      <SuccessModal
        show={showSuccess}
        onClose={handleModalClose}
        startupName={formData.name}
        userId={userId}
      />

      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-extrabold text-indigo-900 text-center mb-2">
          Ecosystem Submission
        </h1>
        <p className="text-center text-gray-600 max-w-xl mb-10 mx-auto">
          Share your startup journey in five quick steps. All data is saved
          securely to a public Firestore collection.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white p-6 sm:p-10 rounded-xl shadow-2xl border border-gray-100"
      >
        {/* Step Indicators */}
        <div className="flex justify-between items-center mb-10 relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -z-10 mx-6" />
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className="flex flex-col items-center relative z-10">
              <div
                className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-white transition duration-300 ease-in-out shadow-md
                ${
                  step === s
                    ? "bg-indigo-600 ring-4 ring-indigo-300"
                    : step > s
                    ? "bg-emerald-500"
                    : "bg-gray-400 hover:bg-gray-500"
                }`}
              >
                {step > s ? <CheckCircle className="w-5 h-5" /> : s}
              </div>
              <span
                className={`text-xs mt-2 transition ${
                  step === s ? "text-indigo-600 font-semibold" : "text-gray-500"
                }`}
              >
                Step {s}
              </span>
            </div>
          ))}
        </div>

        <div className="min-h-[450px] transition-opacity duration-300">
          {renderStepContent()}
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-lg text-sm font-medium bg-red-100 text-red-700">
            {error}
          </div>
        )}

        <div className="flex justify-between mt-8 pt-4 border-t border-gray-100">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="px-6 py-2 rounded-lg bg-gray-200 text-gray-700 font-medium hover:bg-gray-300 transition shadow-md"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          {step < 5 ? (
            <button
              type="button"
              onClick={nextStep}
              disabled={!isCurrentStepValid}
              className={`px-6 py-2 rounded-lg text-white font-medium transition shadow-md ${
                isCurrentStepValid
                  ? "bg-indigo-600 hover:bg-indigo-700"
                  : "bg-indigo-400 cursor-not-allowed"
              }`}
            >
              Next →
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading || !isCurrentStepValid}
              className={`px-6 py-2 rounded-lg text-white font-medium transition shadow-md flex items-center justify-center ${
                isLoading || !isCurrentStepValid
                  ? "bg-emerald-400 cursor-not-allowed"
                  : "bg-emerald-600 hover:bg-emerald-700"
              }`}
            >
              {isLoading ? (
                <>
                  <Loader className="animate-spin w-5 h-5 mr-2" />
                  Submitting...
                </>
              ) : (
                "Submit Startup"
              )}
            </button>
          )}
        </div>
      </form>

      <div className="mt-4 text-xs text-gray-400">
        Current User ID:{" "}
        <span className="font-mono">{userId || "Waiting for auth..."}</span>
      </div>
    </div>
  );
};

export default StartupForm;
