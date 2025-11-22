//  Կառավարում է user-ի մուտքը Firebase-ի միջոցով,
//  Պահում է user-ի տվյալները,
//  Հսկում է՝ որ էջ կարող է user-ը տեսնել՝ login-ի վրա հիմնված,
//  Եվ սահմանում է ամբողջ կայքի հիմնական երթուղիները (routes)։


// Ներմուծում ես React, ռոութերները (Routes/Route/Navigate) և Firebase-ի auth-ը։
// Բացի այդ, բերում ես բոլոր էջերը (Home, Login, Register, AboutUs...)։
import React, { useState, useEffect, ReactElement } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { auth } from "./firebase";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/header";
import GroupChat from "./components/GroupChat";
import Group from "./components/Group";
import Favorites from "./pages/Favorites";
import Sales from "./pages/Sales";
import Services from "./pages/Services";
import OfferCard from "./components/OfferCard";
import OfferDetail from "./components/OfferDetail";
import AboutUs from "./pages/AboutUs";
import "./index.css";
import "./App.css";

//Պահում է՝user-ը մուտք արա՞ծ է (isLoggedIn) նրա email-ը և firebase ID-ն (userEmail, userUid)։
export default function App(): ReactElement {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [userUid, setUserUid] = useState<string | null>(null);
  
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUserUid(user.uid);
        setUserEmail(user.email);
        setIsLoggedIn(true);
        localStorage.setItem("userEmail", user.email || "");
      } else {
        setUserUid(null);
        setUserEmail(null);
        setIsLoggedIn(false);
        localStorage.removeItem("userEmail");
      }
    });

    return () => unsubscribe();
  }, []);
  // Երբ user-ը մուտք է գործում, պահում է email-ը ու uid-ը state-ի մեջ ու localStorage-ում,
  // և նշում է, որ մուտք է արված (isLoggedIn = true)։
  const handleLogin = (email: string, uid?: string): void => {
    localStorage.setItem("userEmail", email);
    setUserEmail(email);
    if (uid) setUserUid(uid);
    setIsLoggedIn(true);
  };
  const handleLogout = (): void => {
    auth.signOut();
    localStorage.removeItem("userEmail");
    setUserEmail(null);
    setUserUid(null);
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <>
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            isLoggedIn && userEmail ? (
              <Home onLogout={handleLogout} userEmail={userEmail} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />

        <Route
          path="/register"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <Register onLogin={handleLogin} />
            )
          }
        />

        <Route
          path="/group"
          element={
            isLoggedIn && userEmail ? (
              <GroupChat currentUserEmail={userEmail} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/sales"
          element={
            isLoggedIn && userEmail ? (
              <Sales onLogout={handleLogout} userEmail={userEmail} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/services"
          element={
            isLoggedIn && userEmail ? (
              <Services onLogout={handleLogout} userEmail={userEmail} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/about-us"
          element={
            isLoggedIn && userEmail ? (
              <AboutUs onLogout={handleLogout} userEmail={userEmail} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route path="/offer/:id" element={<OfferDetail />} /> {/* նոր էջ */}

      </Routes>

      <Group />

    </>
  );
}
