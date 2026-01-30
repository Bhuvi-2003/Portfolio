import React from "react";
import "./App.css";
import "./styles/custom.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <div className="App bg-slate-900">
      <BrowserRouter>
        <CursorGlow />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
        <Footer />
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
