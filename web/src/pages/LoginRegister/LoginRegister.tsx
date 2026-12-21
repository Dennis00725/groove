import { useState } from "react";
import { FaEnvelope, FaLock, FaUser, FaMicrosoft, FaGoogle } from "react-icons/fa";
import Logo from "../../components/Logo";
import "./LoginRegister.css";

export default function LoginRegister() {
  // Your original idea: adding " active" to the wrapper slides from Login to Register.
  const [action, setAction] = useState("");

  return (
    <div className="auth-page">
      <section className="auth-hero">
        <Logo />
        <div className="hero-copy">
          <h1>
            Find your <span className="grad-text">groove.</span>
            <br />
            Play it anywhere.
          </h1>
          <p>Search and stream thousands of tracks, build playlists, and see your listening stats.</p>
        </div>
        <div className="wave" aria-hidden="true">
          {Array.from({ length: 40 }, (_, i) => (
            <span key={i} style={{ height: 30 + Math.abs(Math.sin(i * 0.55)) * 110 }} />
          ))}
        </div>
      </section>

      <section className="auth-panel">
        <div className={`wrapper${action}`}>
          <div className="form-box login">
            <form>
              <h2>Welcome back</h2>
              <p className="sub">Log in to continue listening.</p>
              <div className="input-box">
                <input type="email" placeholder="Email" />
                <FaEnvelope className="icon" />
              </div>
              <div className="input-box">
                <input type="password" placeholder="Password" />
                <FaLock className="icon" />
              </div>
              <div className="remember-forgot">
                <label><input type="checkbox" /> Remember me</label>
                <a href="#">Forgot password?</a>
              </div>
              <button type="submit" className="primary">Log in</button>
              <div className="divider">or continue with</div>
              <div className="sso">
                <button type="button"><FaMicrosoft /> Microsoft</button>
                <button type="button"><FaGoogle /> Google</button>
              </div>
              <p className="switch">
                New to Groove? <a href="#" onClick={() => setAction(" active")}>Create an account</a>
              </p>
            </form>
          </div>

          <div className="form-box register">
            <form>
              <h2>Create your account</h2>
              <p className="sub">Free forever. No credit card needed.</p>
              <div className="input-box">
                <input type="text" placeholder="Username" />
                <FaUser className="icon" />
              </div>
              <div className="input-box">
                <input type="email" placeholder="Email" />
                <FaEnvelope className="icon" />
              </div>
              <div className="input-box">
                <input type="password" placeholder="Password (8+ characters)" />
                <FaLock className="icon" />
              </div>
              <div className="remember-forgot">
                <label><input type="checkbox" /> I agree to the terms &amp; conditions</label>
              </div>
              <button type="submit" className="primary">Sign up</button>
              <p className="switch">
                Already have an account? <a href="#" onClick={() => setAction("")}>Log in</a>
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
