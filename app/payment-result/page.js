
export default function PaymentResult() {
  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-card result-card">
          <span className="checkout-label">MINECLOUD</span>
          <h1>Thanks for your order!</h1>
          <p>
            Your payment is being checked. Please contact our Discord
            support team if you need help with your order.
          </p>
          <a className="checkout-submit" href="/">
            Back to homepage →
          </a>
        </div>
      </div>
    </main>
  );
}
