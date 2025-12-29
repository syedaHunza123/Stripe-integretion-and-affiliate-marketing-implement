import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="home-content">
        <span className="badge">Stripe Demo Project</span>

        <h1>
          Secure Online Payments <br />
          with <span>Stripe</span>
        </h1>

        <p>
          This demo project demonstrates a complete Stripe payment flow using
          React frontend and Node.js backend in test mode.
        </p>

        <div className="buttons">
          <button className="primary" onClick={() => navigate("/pricing")}>
            View Pricing
          </button>

          <button
            className="secondary"
            onClick={() => navigate("/checkout")}
          >
            Try Demo Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
