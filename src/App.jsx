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


