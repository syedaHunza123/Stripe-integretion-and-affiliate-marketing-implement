import { useLocation } from "react-router-dom";
import CheckoutForm from "./components/CheckoutForm";
import "./Checkout.css";

const Checkout = () => {
  const location = useLocation();
  const { amount } = location.state || { amount: 5000 }; // default $50

  // 🔹 Read affiliate code from localStorage
  const affiliateCode = localStorage.getItem("affiliateCode");

  return (
    <div className="checkout">
      <div className="checkout-card">
        <h2>Complete Your Payment</h2>
        <p>
          You are about to pay <strong>${amount / 100}</strong>
        </p>
        {/* ✅ Pass dynamic amount + affiliate code to CheckoutForm */}
        <CheckoutForm amount={amount} affiliateCode={affiliateCode} />
      </div>
    </div>
  );
};

export default Checkout;
