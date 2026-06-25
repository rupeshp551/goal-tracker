import { Link, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FaBullseye,
  FaTasks,
  FaChartLine,
} from "react-icons/fa";

function Landing() {
  const { user } = useSelector((state) => state.auth);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return (
    <div className="landing">

      <section className="hero">

        <h1>Track Your Goals Efficiently</h1>

        <p>
          Stay organized, manage priorities,
          monitor progress, and achieve more
          with GoalTracker.
        </p>

        <div className="hero-buttons">

          <Link to="/register" className="btn">
            Get Started
          </Link>

          <Link to="/login" className="btn btn-reverse">
            Login
          </Link>

        </div>

      </section>

      <section className="landing-features">

        <div className="feature-card">
          <FaBullseye className="feature-icon" />
          <h3>Goal Tracking</h3>
          <p>
            Create, update and manage your goals
            from a single dashboard.
          </p>
        </div>

        <div className="feature-card">
          <FaTasks className="feature-icon" />
          <h3>Priority Management</h3>
          <p>
            Organize tasks using low, medium and
            high priority levels.
          </p>
        </div>

        <div className="feature-card">
          <FaChartLine className="feature-icon" />
          <h3>Activity Heatmap</h3>
          <p>
            Visualize your productivity and track
            goal completion trends over time.
          </p>
        </div>

      </section>

      <section className="how-it-works">

        <h2>How It Works</h2>

        <div className="steps">

          <div className="step">
            <span>1</span>
            <h3>Create Account</h3>
          </div>

          <div className="step">
            <span>2</span>
            <h3>Add Goals</h3>
          </div>

          <div className="step">
            <span>3</span>
            <h3>Track Progress</h3>
          </div>

        </div>

      </section>

      <section className="cta">

        <h2>Ready to start achieving more?</h2>

        <Link to="/register" className="btn">
          Start Now
        </Link>

      </section>

    </div>
  );
}

export default Landing;