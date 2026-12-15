
import Stripe from "stripe";

const plans = {
  basic: {
    name: "MineCloud Basic",
    amount: 299,
  },
  "self-setup": {
    name: "MineCloud Self-Setup",
    amount: 199,
  },
};

export async function POST(request) {
  try {
    const { plan, discord } = await request.json();

    if (!plans[plan]) {
      return Response.json(
        { error: "Invalid hosting plan." },
        { status: 400 }
      );
    }

    if (
      typeof discord !== "string" ||
      discord.trim().length < 2 ||
      discord.length > 50
    ) {
      return Response.json(
        { error: "Please enter a valid Discord username." },
        { status: 400 }
      );
    }

    const secretKey = process.env.STRIPE_SECRET_KEY;
    const siteUrl = process.env.SITE_URL;

    if (!secretKey || !siteUrl) {
      return Response.json(
        { error: "Stripe is not configured yet." },
        { status: 500 }
      );
    }

    const stripe = new Stripe(secretKey);
    const selectedPlan = plans[plan];

    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: selectedPlan.name,
            },
            unit_amount: selectedPlan.amount,
          },
          quantity: 1,
        },
      ],

      success_url: `${siteUrl}/payment-result?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/checkout?plan=${plan}`,

      metadata: {
        plan,
        discord: discord.trim(),
      },
    });

    return Response.json({
      checkoutUrl: session.url,
    });
  } catch (error) {
    console.error("Stripe error:", error);

    return Response.json(
      { error: "Could not create Stripe checkout." },
      { status: 500 }
    );
  }
}
