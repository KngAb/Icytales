
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import "./Newsletter.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!agreed) {
      return;
    }

    // Temporary frontend handling until a backend is connected.
    console.log("Newsletter email:", email);

    setEmail("");
    setAgreed(false);
  };

  return (
    <section className="newsletter">
      <div className="newsletter-container">

       
        {/* Heading */}
        <div className="newsletter-heading">
          <h2>
            Sign up For <span>Exclusive Deals</span>
            <br />
            and Updates
          </h2>

          <p>
            Get 10% off your next order and stay updated
            with our latest offers.
          </p>
        </div>

        {/* Newsletter form */}
        <form
          className="newsletter-form"
          onSubmit={handleSubmit}
        >
          <div className="newsletter-input-group">
            <input
              type="email"
              placeholder="Enter Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email address"
            />

            <button  type="submit" >
              Subscribe
              <ArrowRight size={13} />
            </button>
          </div>

          <label className="newsletter-consent">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              required
            />

            <span>
              I agree to the{" "}
              <a href="/privacy-policy">
                Privacy Policy
              </a>
            </span>
          </label>
        </form>

      </div>
    </section>
  );
};

export default Newsletter;
