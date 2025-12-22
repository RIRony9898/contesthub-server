import dotenv from "dotenv";
import Stripe from "stripe";
import mongo from "../../MongoDB.mjs";
dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2022-11-15",
});

const createSession = async (req, res) => {
  try {
    const { contestId, price, userEmail, username, userId } = req.body;

    if (!contestId || !price || !userEmail) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Contest Registration: ${contestId}`,
              metadata: { contestId },
            },
            unit_amount: Math.round(parseFloat(price) * 100),
          },
          quantity: 1,
        },
      ],
      metadata: {
        contestId,
        userEmail,
        userId: userId || "",
        username: username || "",
      },
      success_url: `${
        process.env.CLIENT_URL || "http://localhost:5173"
      }/payment?session_id={CHECKOUT_SESSION_ID}&status=success`,
      cancel_url: `${
        process.env.CLIENT_URL || "http://localhost:5173"
      }/payment?status=cancel`,
    });

    res.json({ url: session.url, id: session.id });
  } catch (err) {
    console.error("createSession error", err);
    res
      .status(500)
      .json({ message: "Failed to create session", error: err.message });
  }
};

const webhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed.", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const { contestId, userEmail, userId, username } = session.metadata || {};

    try {
      const db = await mongo();
      // increment participants and add registration record
      const contestRes = await db
        .collection("contests")
        .findOneAndUpdate(
          { _id: new (await import("mongodb")).ObjectId(contestId) },
          {
            $inc: { participants: 1 },
            $push: {
              registrations: {
                email: userEmail,
                userId,
                username,
                paidAt: new Date(),
                sessionId: session.id,
              },
            },
          }
        );

      // store registration separately as well
      await db
        .collection("registrations")
        .insertOne({
          contestId,
          userEmail,
          userId,
          username,
          paidAt: new Date(),
          sessionId: session.id,
        });

      console.log("Payment recorded for contest", contestId);
    } catch (err) {
      console.error("Failed to record payment", err);
      return res.status(500).send("Failed to record payment");
    }
  }

  res.json({ received: true });
};

export default { createSession, webhook };
