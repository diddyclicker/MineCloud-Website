
export async function POST(request) {
  try {
    const { plan, discord } = await request.json();

    const plans = {
      basic: {
        name: "MineCloud Basic",
        price: "2.99",
      },
      "self-setup": {
        name: "MineCloud Self-Setup",
        price: "1.99",
      },
    };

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

    const apiKey = process.env.MOLLIE_API_KEY;
    const siteUrl = process.env.SITE_URL;

    if (!apiKey || !siteUrl) {
      return Response.json(
        { error: "Payment system is not configured yet." },
        { status: 500 }
      );
    }

    const selectedPlan = plans[plan];

    const paymentResponse = await fetch(
      "https://api.mollie.com/v2/payments",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: {
            currency: "EUR",
            value: selectedPlan.price,
          },
          description: selectedPlan.name,
          redirectUrl: `${siteUrl}/payment-result`,
          method: ["ideal", "paypal"],
          metadata: {
            plan,
            discord: discord.trim(),
          },
        }),
      }
    );

    const payment = await paymentResponse.json();

    if (!paymentResponse.ok) {
      console.error("Mollie error:", payment);
      return Response.json(
        { error: "Could not create payment." },
        { status: 502 }
      );
    }

    return Response.json({
      checkoutUrl: payment._links.checkout.href,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}
