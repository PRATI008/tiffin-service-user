import React from "react";
import { FaTimes, FaPrint, FaCheckCircle, FaFileInvoice } from "react-icons/fa";

const InvoiceModal = ({ order, onClose }) => {
  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const taxAmount = Math.round(order.totalAmount * 0.05);
  const subtotal = order.totalAmount - taxAmount;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.65)",
        zIndex: 100000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          maxWidth: "480px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "24px",
          boxSizing: "border-box",
          animation: "scaleIn 0.2s ease",
          position: "relative",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
          <div>
            <span style={{ fontSize: "10px", fontWeight: 800, color: "orangered", letterSpacing: "1px" }}>
              OFFICIAL TAX INVOICE
            </span>
            <h2 style={{ margin: "2px 0 0", fontSize: "20px", color: "#111" }}>SHRIPRA TIFFIN SERVICE</h2>
            <small style={{ color: "#777", fontSize: "11px" }}>
              FSSAI Lic: 11423850001294 • GSTIN: 23AABCS1429B1Z0
            </small>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{
              background: "#f0f0f0",
              border: "none",
              borderRadius: "50%",
              width: "32px",
              height: "32px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <FaTimes />
          </button>
        </div>

        {/* Invoice Metadata */}
        <div
          style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "12px",
            marginBottom: "16px",
            fontSize: "12px",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "8px",
          }}
        >
          <div>
            <span style={{ color: "#64748b", display: "block" }}>Invoice No:</span>
            <strong>INV-{order.id}</strong>
          </div>
          <div>
            <span style={{ color: "#64748b", display: "block" }}>Date & Time:</span>
            <strong>{order.date}</strong>
          </div>
          <div>
            <span style={{ color: "#64748b", display: "block" }}>Payment Mode:</span>
            <strong>{order.paymentMethod}</strong>
          </div>
          <div>
            <span style={{ color: "#64748b", display: "block" }}>Transaction ID:</span>
            <strong style={{ fontSize: "11px" }}>{order.transactionId || "TXN_77492193"}</strong>
          </div>
        </div>

        {/* Billed To */}
        <div style={{ marginBottom: "16px", fontSize: "12px" }}>
          <span style={{ color: "#64748b", display: "block" }}>Delivering & Billed to:</span>
          <strong style={{ color: "#222" }}>{order.deliveryAddress}</strong>
        </div>

        {/* Itemized Table */}
        <div style={{ marginBottom: "16px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
            <thead>
              <tr style={{ borderBottom: "1.5px solid #cbd5e1", textAlign: "left", color: "#475569" }}>
                <th style={{ padding: "6px 0" }}>Item Description</th>
                <th style={{ padding: "6px 0", textAlign: "center" }}>Qty</th>
                <th style={{ padding: "6px 0", textAlign: "right" }}>Price</th>
                <th style={{ padding: "6px 0", textAlign: "right" }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items?.map((it, idx) => (
                <tr key={idx} style={{ borderBottom: "1px dashed #e2e8f0" }}>
                  <td style={{ padding: "8px 0", color: "#1e293b", fontWeight: 600 }}>{it.name}</td>
                  <td style={{ padding: "8px 0", textAlign: "center" }}>{it.quantity}</td>
                  <td style={{ padding: "8px 0", textAlign: "right" }}>₹{it.price}</td>
                  <td style={{ padding: "8px 0", textAlign: "right", fontWeight: 700 }}>
                    ₹{it.price * it.quantity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Tax & Total Calculation */}
        <div style={{ borderTop: "1.5px solid #cbd5e1", paddingTop: "10px", fontSize: "12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px", color: "#64748b" }}>
            <span>Item Subtotal:</span>
            <span>₹{subtotal}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px", color: "#64748b" }}>
            <span>Delivery Fee:</span>
            <span style={{ color: "#16a34a" }}>FREE</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", color: "#64748b" }}>
            <span>CGST (2.5%) + SGST (2.5%):</span>
            <span>₹{taxAmount}</span>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "16px",
              fontWeight: 800,
              color: "#0f172a",
              borderTop: "1px solid #e2e8f0",
              paddingTop: "8px",
            }}
          >
            <span>Total Amount Paid:</span>
            <span style={{ color: "orangered" }}>₹{order.totalAmount}</span>
          </div>
        </div>

        {/* Print Button */}
        <button
          type="button"
          onClick={handlePrint}
          style={{
            width: "100%",
            marginTop: "20px",
            padding: "12px",
            background: "orangered",
            color: "white",
            border: "none",
            borderRadius: "12px",
            fontWeight: 800,
            fontSize: "13px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            cursor: "pointer",
          }}
        >
          <FaPrint /> Print / Save Tax Invoice
        </button>
      </div>
    </div>
  );
};

export default InvoiceModal;

