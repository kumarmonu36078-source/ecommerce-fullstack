
import Stripe from "stripe";

const stripeClient = new Stripe(
  process.env.STRIPE_SECRET_KEY
);

export const stripePayment = async (req, res) => {
  try {
    const { items } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Cart items are required",
      });
    }

    const lineItems = items.map((item) => ({
      price_data: {
        currency: "inr",
        product_data: {
          name: item.title,
        },
        unit_amount: Math.round(
          Number(item.unitPrice) * 100
        ),
      },
      quantity: Number(item.quantity),
    }));

    const session =
      await stripeClient.checkout.sessions.create({
        line_items: lineItems,
        mode: "payment",

        success_url:
          "http://localhost:5173/success?session_id={CHECKOUT_SESSION_ID}",

        cancel_url:
          "http://localhost:5173/cancel",
      });

    return res.status(200).json({
      success: true,
      url: session.url,
      sessionId: session.id,
    });

  } catch (error) {
    console.error("Stripe Payment Error:", error);

    return res.status(500).json({
      message: error.message || "Payment failed",
    });
  }
};
