import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from './pages/Login';
import PayslipForm from './pages/PayslipForm';
import PayslipPreview from './pages/PayslipPreview';
import Header from "./components/Header";
import "./styles/style.css";
function App(){
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/form" element={<PayslipForm />} />
        <Route path="/preview" element={<PayslipPreview />} />
      </Routes>
      </div>
  );
}
export default App;