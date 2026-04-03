import React, { useEffect } from "react";
import { useThemeStore } from "./store/theme.store";
import { Routes, Route } from "react-router-dom";
import Layout from "./layouts/Layout";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import useAuthStore from "./store/auth.store";

const App = () => {
  const { checkAuth } = useAuthStore();
  const { theme } = useThemeStore();

  const Create = () => <h1>Create</h1>;
  const Saved = () => <h1>Saved</h1>;

  useEffect(() => {
    checkAuth();
    document.documentElement.className = theme;
  }, [theme, checkAuth]);

  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create" element={<Create />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
