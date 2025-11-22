import React from "react";
import "./Header.css";
export default function Header()
{
    const logoSrc = "/images/Vetri-logo.png";
    return (
        <header className="topbar header-fixed">
        <div className="header-left">
        <img className="logo" src="/images/Vetri-logo.png" alt="Vetri IT Systems logo" />
        <div className="brand">
        <div className="brand-title">VETRI IT SYSTEMS</div>
        <div className="brand-sub">-Employee Payslip-</div>
        </div>
        </div>
        <div className="top-actions">
        <button className="link">Generate Payslip</button>
        <button className="btn-log">Logout</button>
        </div>
        </header>
    );
}