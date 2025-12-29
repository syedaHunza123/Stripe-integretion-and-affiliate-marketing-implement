import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./Pricing.css";

const Pricing = () => {
  const navigate = useNavigate();

  // 🔹 Affiliate code URL se uthao aur localStorage me save karo
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref) {
      localStorage.setItem("affiliateCode", ref);
    }
  }, []);

  const plans = [
    { name: "Basic", price: 50 },
    { name: "Pro", price: 100 },
    { name: "Premium", price: 150 },
  ];

  const handlePay = (price) => {
    // 🔹 Affiliate code localStorage se read karo
    const affiliateCode = localStorage.getItem("affiliateCode");

    // 🔹 Navigate to Checkout page and pass amount + affiliateCode
    navigate("/checkout", { state: { amount: price * 100, affiliateCode } }); // cents
  };

  return (
    <div className="pricing">
      <h1>Choose Your Plan</h1>
      <p>Select the best plan for your demo payments</p>

      <div className="plans">
        {plans.map((plan) => (
          <div key={plan.name} className="plan-card">
            <h2>{plan.name}</h2>
            <p>${plan.price}</p>
            <button onClick={() => handlePay(plan.price)}>
              Pay Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
