import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/style.css";
export default function PayslipForm() {
  const [form, setForm] = useState({
    name: "Yedidyah Cherub",
    id: "1122334455",
    payPeriod: "Sep 1, 2025 - Sep 30, 2025",
    paidDays: "26",
    lossOfPay: "0",
    paymentDate: "Oct 15, 2025",
    basic: "15000",
    incentive: "1000",
    tax: "500",
  });
  const navigate = useNavigate();
  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
const handleGenerate = () => {
  console.log("handleGenerate running, form:", form); 
  try {
sessionStorage.setItem("payslip",JSON.stringify(form));
console.log("sessionStorage saved:",
  sessionStorage.getItem("payslip"));
navigate("/preview");
} catch (err) {
  console.error("sessionStorage set failed:", err);
}
};
  const gross = Number(form.basic) + Number(form.incentive);
  const totalDeduction = Number(form.tax);
  const netPayable = gross - totalDeduction;
  return (
    <div className="page-container">
      <div className="form-container">
        <h2 className="page-title">EMPLOYEE PAYSLIP GENERATOR</h2>
        <div className="company-card">
          <img className="small-logo" src="/images/Vetri-logo.png" alt="logo" />
          <div>
            <h3 className="company-title">VETRI IT SYSTEMS PVT LTD.,</h3>
            <p className="company-address">
              Shanthi complex, Second floor,<br /> 
              Surandai, Tenkasi – 627 859 
            </p>
          </div>
          <div className="pay-month-box">
            <div className="small-label">Payslip for the Month</div>
            <div className="big-value">OCTOBER 2025</div>
          </div>
        </div>
        <h3 className="section-title">Employee Pay Summary<span className="star">*</span></h3>
        <div className="summary-grid">
          <div>
            <label>Employee Name</label>
            <input name="name" value={form.name} onChange={update} />
          </div>
          <div>
            <label>Paid Days</label>
            <input name="paidDays" value={form.paidDays} onChange={update} />
          </div>
          <div>
            <label>Employee ID</label>
            <input name="id" value={form.id} onChange={update} />
          </div>
          <div>
            <label>Loss of Pay Days</label>
            <input name="lossOfPay" value={form.lossOfPay} onChange={update} />
          </div>
          <div>
            <label>Pay Period</label>
            <input name="payPeriod" value={form.payPeriod} onChange={update} />
          </div>
          <div>
            <label>Payment Date</label>
            <input name="paymentDate" value={form.paymentDate} onChange={update} />
          </div>
        </div>
        <h3 className="section-title">Income Details<span className="star">*</span></h3>
        <div className="income-container">
          <div className="income-box">
            <h4>Earnings</h4>
            <div className="line">
              <span>Basic</span>
              <input name="basic" value={form.basic} onChange={update} />
            </div>
            <div className="line">
              <span>Incentive</span>
              <input name="incentive" value={form.incentive} onChange={update} />
            </div>
            <div className="total-row purple-row">
              <span>Gross Earnings</span>
              <span>₹ {gross || 0}</span>
            </div>
          </div>
          <div className="income-box">
            <h4>Deduction</h4>
            <div className="line">
              <span>Income Tax</span>
              <input name="tax" value={form.tax} onChange={update} />
            </div>
            <div className="total-row purple-row">
              <span>Total Deduction</span>
              <span>₹ {totalDeduction || 0}</span>
            </div>
          </div>
        </div>
        <div className="net-box">
          <span>TOTAL NET PAYABLE</span>
          <span>Gross Earnings-TotalDeduction</span>
          <span className="net-amount">₹ {netPayable || 0}</span>
        </div>
        <p className="in-words">Amount in words : Indian Rupee Fifteen thousand Five Hundred Only</p>
        <button type="button" onClick={handleGenerate} className="btn-primary-large">Generate Payslip</button>
      </div>
    </div>
  );
}