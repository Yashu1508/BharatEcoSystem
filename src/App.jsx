// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import NavBar from "./components/NavBar";
// import "./index.css";
// import Home from "./pages/Home";
// import Footer from "./components/Footer";
// import Resource from "./pages/Resource";
// import Startups from "./pages/Startups";
// import Investor from "./pages/Investor";
// import Register from "./pages/Register";
// import Login from "./pages/Login";

// const App = () => {
//   return (
//     <div>
//       <NavBar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/resource" element={<Resource />} />
//         <Route path="/startups" element={<Startups />} />
//         <Route path="/investor" element={<Investor />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>
//       <Footer />
//     </div>
//   );
// };

// export default App;


// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import NavBar from "./components/NavBar";
// import "./index.css";
// import Home from "./pages/Home";
// import Footer from "./components/Footer";

// // import Resource from "./pages/Resource";
// import Startups from "./pages/Startups";
// import Investor from "./pages/Investor";
// import Register from "./pages/Register";
// import Login from "./pages/Login";
// import Resource from "./pages/Resource";
// import News from "./pages/News";

// // Resource Category Pages
// // import Networking from "./pages/Resources/Networking";
// // import CyberSecurity from "./pages/Resources/CyberSecurity";
// // import WebDev from "./pages/Resources/WebDev";
// // import Tools from "./pages/Resources/Tools";
// // import OSProtocols from "./pages/Resources/OSProtocols";

// const App = () => {
//   return (
//     <div>
//       <NavBar />
//       <Routes>

//         <Route path="/" element={<Home />} />

//         {/* Resource Main Page */}
//         <Route path="/resource" element={<Resource />} />
//         <Route path="/news" element={<News />} />

//         {/* Resource Sub Pages */}
//         {/* <Route path="/resource/networking" element={<Networking />} />
//         <Route path="/resource/cybersecurity" element={<CyberSecurity />} />
//         <Route path="/resource/webdev" element={<WebDev />} />
//         <Route path="/resource/tools" element={<Tools />} />
//         <Route path="/resource/os" element={<OSProtocols />} /> */}

//         {/* Other Pages */}
//         <Route path="/startups" element={<Startups />} />
//         <Route path="/investor" element={<Investor />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/login" element={<Login />} />

//       </Routes>
//       <Footer />
//     </div>
//   );
// };

// export default App;


import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import MainScreen from "./pages/MainScreen";
import "./index.css";

const App = () => {
  return (
    <Routes>
      <Route path="/mainscreen" element={<MainScreen />} />

      <Route path="/" element={<Navigate to="/mainscreen" replace />} />

      <Route path="*" element={<Navigate to="/mainscreen" replace />} />
    </Routes>
  );
};

export default App;


