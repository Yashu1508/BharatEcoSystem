import React, { useState } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

import Home from "./Home";
import Resource from "./Resource";
import News from "./News";
import Startups from "./Startups";
import Investor from "./Investor";
import Register from "./Register";
import Login from "./Login";
import Contact from "./Contact";
import Events from "./Events";

const MainScreen = () => {
  const [section, setSection] = useState("home");

  // load page
  const renderSection = () => {
    switch (section) {
      case "home": return <Home />;
      case "resource": return <Resource />;
      case "news": return <News />;
      case "events": return <Events />;
      case "startups": return <Startups />;
      case "contact": return <Contact />;
      case "investor": return <Investor />;
      case "register": return <Register />;
      case "login": return <Login />;
      default: return <Home />;
    }
  };

  return (
    <>
      <NavBar setSection={setSection} />

      <div className="mt-4 p-4">
        {renderSection()}
      </div>

      <Footer />
    </>
  );
};

export default MainScreen;
