import { Link } from "react-router-dom";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function Landing() {
  return (
    <div className="landing">
      <div className="brand big">
        <ShieldCheck /> VERIX
      </div>

      <h1>
        Prove what matters.
        <br />
        <span>Share only what is needed.</span>
      </h1>

      <p>
        A privacy-first identity and credential network for education,
        employment, professional licenses and trusted verification.
      </p>

      <div className="actions">
        <Link to="/signup" className="primary">
          Create your identity <ArrowRight />
        </Link>

        <Link to="/login" className="secondary">
          Sign in
        </Link>
      </div>
    </div>
  );
}