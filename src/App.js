
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import { ToastContainer } from "react-toastify";

export default function App() {
  return (
    <>

      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} /> 
        <Route path="/dashboard" element={<Dashboard />} />

      </Routes>

      <ToastContainer position="top-right" />
    </>
  );
}
