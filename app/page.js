
const plans = [
  {
    name: "Self-Setup",
    price: "€1.99",
    description: "Already have a Minecraft server ZIP?",
    features: [
      "Server ZIP import",
      "Basic setup assistance",
      "Discord support",
    ],
  },
  {
    name: "Basic",
    price: "€2.99",
    description: "Let MineCloud set up your server.",
    features: [
      "Server setup",
      "Server configuration",
      "Discord support",
    ],
    popular: true,
  },
];

export default function Home() {
  const discord = "https://discord.gg/hpfuPJDJBg";

  return (
    <main>
      <nav className="navbar">
        <a href="#" className="brand">
          <img src="/logo.png" alt="MineCloud" />
          <span>MineCloud</span>
        </a>

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <a className="nav-button" href={discord}>Discord</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <div className="pill">☁️ YOUR MINECRAFT HOSTING</div>

          <h1>
            Your world.
            <br />
            <span>Our cloud.</span>
          </h1>

          <p>
            Simple and affordable Minecraft server hosting.
            Get your server started with MineCloud.
          </p>

          <div className="hero-buttons">
            <a href="#pricing" className="primary-button">
              View Plans →
            </a>

            <a href={discord} className="secondary-button">
              Join Discord
            </a>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-glow"></div>

          <div className="hero-content-card">
            <span className="online-dot"></span>
            MINECLOUD HOSTING

            <h2>Built for your next adventure.</h2>

            <p>Simple. Affordable. Reliable.</p>

            <span className="hero-tag">
              MINECRAFT SERVER HOSTING
            </span>
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-heading">
          <span>WHY MINECLOUD?</span>
          <h2>Hosting made simple.</h2>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Simple setup</h3>
            <p>
              Get started without complicated configuration.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">☁️</div>
            <h3>Cloud hosting</h3>
            <p>
              Your Minecraft server, managed through MineCloud.
            </p>
          </article>

          <article className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Discord support</h3>
            <p>
              Contact us through our Discord community.
            </p>
          </article>
        </div>
      </section>

      <section className="pricing" id="pricing">
        <div className="section-heading">
          <span>OUR PRICING</span>
          <h2>Choose your plan.</h2>
          <p>Simple pricing. No unnecessary complications.</p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan) => (
            <article
              className={`price-card ${plan.popular ? "popular" : ""}`}
              key={plan.name}
            >
              {plan.popular && (
                <div className="popular-label">POPULAR</div>
              )}

              <h3>{plan.name}</h3>
              <p>{plan.description}</p>

              <div className="price">
                {plan.price}
                <span>/month</span>
              </div>

              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>✓ {feature}</li>
                ))}
              </ul>

              <a
                href={`/checkout?plan=${plan.name === "Basic" ? "basic" : "self-setup"}`}
                className="primary-button price-button"
              >
                Order now →
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="section-heading">
          <span>GOT QUESTIONS?</span>
          <h2>Frequently asked questions.</h2>
        </div>

        <details>
          <summary>How do I order?</summary>
          <p>
            Choose a hosting plan and complete the checkout.
            You can also contact us through Discord.
          </p>
        </details>

        <details>
          <summary>Can I use my own server files?</summary>
          <p>
            Yes, choose Self-Setup and provide your server ZIP
            for review and import.
          </p>
        </details>

        <details>
          <summary>How can I get support?</summary>
          <p>
            Join our Discord and contact our support team.
          </p>
        </details>
      </section>

      <footer>
        <a href="#" className="brand">
          <img src="/logo.png" alt="" />
          <span>MineCloud</span>
        </a>

        <p>
          © {new Date().getFullYear()} MineCloud. All rights reserved.
        </p>

        <a href={discord}>Join our Discord →</a>
      </footer>
    </main>
  );
}
