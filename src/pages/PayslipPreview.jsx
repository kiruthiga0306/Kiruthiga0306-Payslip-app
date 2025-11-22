import React, { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useNavigate } from "react-router-dom";
export default function PayslipPreview() {
  const [data, setData] = useState(null);
  const ref = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    const s = sessionStorage.getItem("payslip");
    if (!s) {
      navigate("/form");
      return;
    }
    setData(JSON.parse(s));
  }, [navigate]);
  if (!data) return null;
  const gross = Number(data.basic) + Number(data.incentive);
  const totalDeduction = Number(data.tax);
  const netPayable = gross - totalDeduction;
  const handlePrint = () => window.print();
  const handleDownload = async () => {
    const element = ref.current;
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = 210;
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("payslip.pdf");
  };
  return (
    <div style={{ background: "#F3F8EC", minHeight: "100vh" }}>
      <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
        <h3 style={{ textAlign: "center", marginBottom: 20 }}>EMPLOYEE PAYSLIP</h3>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 25 }}>
          <button
            onClick={handlePrint}
            style={{
              background: "#fff",
              border: "1px solid #ccc",
              padding: "6px 18px",
              borderRadius: "8px",
              display: "flex",
              gap: 6,
              alignItems: "center",
            }}
          >
            🖨 Print
          </button>
          <button
            onClick={handleDownload}
            style={{
              background: "#3B2B7A",
              color: "#fff",
              padding: "6px 18px",
              borderRadius: "8px",
              border: "none",
              display: "flex",
              gap: 6,
              alignItems: "center",
            }}
          >
            ⬇ Download
          </button>
        </div>
        <div
          ref={ref}
          style={{
            width: "750px",
            background: "#fff",
            margin: "0 auto",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div style={{ display: "flex", gap: 12 }}>
              <img src="/images/Vetri-logo.png" alt="logo" style={{ width: 70 }} />
              <div>
                <h4>VETRI IT SYSTEMS PVT LTD.,</h4>
                <p style={{ fontSize: 13, margin: 0 }}>
                  Shanthi complex, Second floor, Surandai, Tenkasi – 627859
                </p>
                <p style={{ fontSize: 13, margin: 0 }}>India</p>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <h4>EMPLOYEE STATEMENT</h4>
              <p style={{ fontSize: 13 }}>OCTOBER 2025</p>
            </div>
          </div>
          <hr />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div>
              <p><strong>Employee Name:</strong> {data.name}</p>
              <p><strong>Employee ID:</strong> {data.id}</p>
              <p><strong>Pay Period:</strong> {data.payPeriod}</p>
            </div>
            <div style={{ textAlign: "right" }}>
              <p><strong>Paid Days:</strong> {data.paidDays}</p>
              <p><strong>Payment Date:</strong> {data.paymentDate}</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 18 }}>
            <div style={{ flex: 1 }}>
              <div style={{ background: "#F7FBEF", padding: 15, borderRadius: 8 }}>
                <h4>Earnings</h4>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p>Basic</p> <p>₹ {data.basic}</p>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p>Incentive</p> <p>₹ {data.incentive}</p>
                </div>
                <div style={{ borderTop: "1px solid #ddd", marginTop: 8, paddingTop: 8 }}>
                  <p style={{ fontWeight: "bold", display: "flex", justifyContent: "space-between" }}>
                    <span>Gross Earnings</span> <span>₹ {gross}</span>
                  </p>
                </div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ background: "#F7FBEF", padding: 15, borderRadius: 8 }}>
                <h4>Deductions</h4>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <p>Income Tax</p> <p>₹ {data.tax}</p>
                </div>
                <div style={{ borderTop: "1px solid #ddd", marginTop: 8, paddingTop: 8 }}>
                  <p style={{ fontWeight: "bold", display: "flex", justifyContent: "space-between" }}>
                    <span>Total Deduction</span> <span>₹ {totalDeduction}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div
            style={{
              marginTop: 20,
              padding: 12,
              background: "#FFFFFF",
              border: "1px solid #C7C7C7",
              borderRadius: 8,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h4>Total Net Payable</h4>
              <div
                style={{
                  background: "#3B2B7A",
                  color: "#fff",
                  padding: "10px 20px",
                  borderRadius: 10,
                  fontWeight: "bold",
                }}
              >
                ₹ {netPayable}
              </div>
            </div>
            <p style={{ fontSize: 12, color: "#666" }}>
              Gross Earnings - Total Deduction
            </p>
          </div>
          <p style={{ marginTop: 20, color: "#555" }}>
            Amount in words: Indian Rupee Fifteen thousand Five Hundred Only
          </p>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 30 }}>
            <div style={{ width: "45%" }}>
              <hr />
              <p style={{ fontWeight: "bold" }}>Yedidayah Cherub</p>
              <p style={{ fontSize: 12 }}>Employee, Vetri IT Systems Pvt Ltd</p>
            </div>
            <div style={{ width: "45%", textAlign: "right" }}>
              <hr />
              <p style={{ fontWeight: "bold" }}>Authorised Name</p>
              <p style={{ fontSize: 12 }}>Managing Director</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}