import React, { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const CheckoutForm = ({ amount }) => {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) {
      setMessage("Stripe is still loading. Please wait...");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // 🔹 Affiliate code frontend se localStorage se read karo
      const affiliateCode = localStorage.getItem("affiliateCode");

      // 🔹 Backend ko amount + affiliateCode bhejo
      const response = await fetch(
        "http://localhost:3000/create-payment-intent",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            amount,           // cents
            affiliateCode     // optional
          }),
        }
      );

      if (!response.ok) throw new Error("Backend error while creating payment");

      const { clientSecret } = await response.json();
      if (!clientSecret) throw new Error("Client secret not received");

      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
        },
      });

      if (result.error) {
        setMessage("❌ Payment Failed: " + result.error.message);
      } else if (result.paymentIntent.status === "succeeded") {
        setMessage(`✅ Payment Successful! Amount: $${amount / 100}` +
                   (affiliateCode ? ` | Affiliate: ${affiliateCode}` : ""));
      }
    } catch (error) {
      setMessage("❌ Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-form">
      <CardElement
        options={{
          hidePostalCode: true,
          style: {
            base: {
              fontSize: "16px",
              color: "#32325d",
              fontFamily: "Inter, Arial, sans-serif",
              "::placeholder": { color: "#a0aec0" },
            },
            invalid: { color: "#e74c3c" },
          },
        }}
      />

      <button type="submit" disabled={!stripe || loading}>
        {loading ? "Processing..." : `Pay $${amount / 100}`}
      </button>

      {message && (
        <p
          className={`message ${
            message.includes("Successful") ? "success" : "error"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
};

export default CheckoutForm;
