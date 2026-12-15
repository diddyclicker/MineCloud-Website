
"use client";

import { useState } from "react";

export default function Checkout() {
  const [plan, setPlan] = useState("basic");
  const [discord, setDiscord] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const prices = {
    basic: "2.99",
    "self-setup": "1.99",
  };

  async function submitOrder(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, discord }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      window.location.href = data.checkoutUrl;
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <a href="/" className="checkout-back">← Back to MineCloud</a>

        <div className="checkout-heading">
          <span className="checkout-label">MINECLOUD CHECKOUT</span>
          <h1>Complete your order.</h1>
          <p>Choose your hosting plan and enter your Discord username.</p>
        </div>

        <form onSubmit={submitOrder} className="checkout-card">
          <label>Choose your plan</label>

          <div className="checkout-plans">
            <button
              type="button"
              className={plan === "basic" ? "plan-option selected" : "plan-option"}
              onClick={() => setPlan("basic")}
            >
              <span>Basic</span>
              <strong>€2.99</strong>
              <small>per month</small>
            </button>

            <button
              type="button"
              className={plan === "self-setup" ? "plan-option selected" : "plan-option"}
              onClick={() => setPlan("self-setup")}
            >
              <span>Self-Setup</span>
              <strong>€1.99</strong>
              <small>per month</small>
            </button>
          </div>

          <label htmlFor="discord">Discord username</label>
          <input
            id="discord"
            value={discord}
            onChange={(e) => setDiscord(e.target.value)}
            placeholder="yourusername"
            required
            maxLength={50}
          />

          <div className="checkout-total">
            <span>Total for the first month</span>
            <strong>€{prices[plan]}</strong>
          </div>

          {error && <p className="checkout-error">{error}</p>}

          <button className="checkout-submit" disabled={loading}>
            {loading ? "Preparing checkout..." : "Continue to payment →"}
          </button>

          <p className="checkout-note">
            Payment processing is handled by our payment provider.
          </p>
        </form>
      </div>
    </main>
  );
}
