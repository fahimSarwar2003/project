import { useState } from "react";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import Gents from "./pages/gents/Gents";
import Ladies from "./pages/ladies/Ladies";
import Kids from "./pages/kids/Kids";
import Login from "./pages/login/Login";
import Card from "./pages/card/Card";
import Footer from "./components/footer/Footer";
import Register from './pages/register/Signup'
import Signup from "./pages/register/Signup";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="app-layout">
      {/* Navbar always at top */}
      <Navbar />
    
      {/* Main content area */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gents" element={<Gents />} />
          <Route path="/ladies" element={<Ladies />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/login" element={<Login />} />
          <Route path="/card" element={<Card />} />
          <Route path="/signup" element={<Signup/>} ></Route>
        </Routes>
      </main>

      {/* Footer always at bottom */}
      <Footer />
    </div>
  );
}

export default App;
