import React from "react";
import visaLogo from "../../images/visa.png";
import mastercardLogo from "../../images/mastercard.png";
import paypalLogo from "../../images/paypal.png";

const API_URL = process.env.REACT_APP_API_URL;

export default function PaymentSection({
  paymentMethod,
  setPaymentMethod,
  formData,
  items,
  validateForm,
  loading,
  setLoading,
}) {
  const logoBadgeStyle = {
    height: "24px",
    width: "38px",
    objectFit: "contain",
    borderRadius: "6px",
    border: "1px solid #e2e8f0",
    backgroundColor: "#ffffff",
    padding: "2px 4px",
  };

  const handleStripePay = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/checkout/create-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          customer: { ...formData, email: formData.email },
          items,
          preferredMethod: paymentMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.message || "Erreur Stripe");
      }

      window.location.href = data.url;
    } catch (err) {
      alert(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="ckSection">
      <h2 className="ckH2">Paiement</h2>
      <p className="ckSmall">Toutes les transactions sont sécurisées et chiffrées.</p>

      {/* Option Carte bancaire (Visa + Mastercard) */}
      <div
        className="ckPayBox"
        onClick={() => setPaymentMethod("stripe")}
        style={{ cursor: "pointer" }}
      >
        <div className="ckPayTop">
          <label className="ckRadio">
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "stripe"}
              onChange={() => setPaymentMethod("stripe")}
            />
            Carte bancaire
          </label>
          <div className="ckBadges">
            <img src={visaLogo} alt="Visa" style={logoBadgeStyle} />
            <img src={mastercardLogo} alt="Mastercard" style={logoBadgeStyle} />
          </div>
        </div>
      </div>

      {/* Option PayPal */}
      <div
        className="ckPayBox"
        onClick={() => setPaymentMethod("paypal")}
        style={{ cursor: "pointer" }}
      >
        <div className="ckPayTop">
          <label className="ckRadio">
            <input
              type="radio"
              name="payment"
              checked={paymentMethod === "paypal"}
              onChange={() => setPaymentMethod("paypal")}
            />
            PayPal
          </label>
          <div className="ckBadges">
            <img src={paypalLogo} alt="PayPal" style={logoBadgeStyle} />
          </div>
        </div>
      </div>

      <button
        type="button"
        className="ckPayBtn"
        onClick={handleStripePay}
        disabled={loading}
      >
        {loading
          ? "Redirection..."
          : paymentMethod === "paypal"
          ? "Payer avec PayPal"
          : "Payer maintenant"}
      </button>
    </div>
  );
}
