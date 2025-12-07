import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Demo from "./pages/Demo";
import Prototype from "./pages/Prototype";
import AutoDemo from "./pages/AutoDemo";
import "./styles.css";

export default function App() {
  const [lang, setLang] = useState("ru");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing lang={lang} setLang={setLang} />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/prototype" element={<Prototype />} />
        <Route path="/auto-demo" element={<AutoDemo lang={lang} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
