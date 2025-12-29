require("dotenv").config();
const express = require("express");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);
const cors = require("cors");

const app = express();

// ✅ CORS (frontend runs on 3001)
app.use(cors({
  origin: "http://localhost:3001",
  methods: ["GET", "POST"],
}));

app.use(express.json());

// ✅ Stripe Payment Intent API with Affiliate
app.post("/create-payment-intent", async (req, res) => {
  const { amount, affiliateCode } = req.body;

  // ✅ validation
  if (!amount || amount <= 0) {
    return res.status(400).json({ error: "Invalid amount" });
  }

  try {
    // 🔹 Create PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount, // cents (1000 = $10)
      currency: "usd",
      automatic_payment_methods: { enabled: true },
    });

    // 🔹 Affiliate commission logic (example 10%)
    if (affiliateCode) {
      const commission = amount * 0.1; // 10%
      console.log("Affiliate Sale:");
      console.log("Affiliate Code:", affiliateCode);
      console.log("Amount Paid:", amount / 100, "$");
      console.log("Commission Earned:", commission / 100, "$");
      
      // ✅ Optional: Save to DB instead of console
      // db.collection("affiliateSales").insertOne({ affiliateCode, amount, commission, date: new Date() });
    }

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
