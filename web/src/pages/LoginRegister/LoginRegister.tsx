import { useState } from "react";
import type { ChangeEvent, FormEvent, MouseEvent } from "react";
import { FaEnvelope, FaLock, FaUser, FaMicrosoft, FaGoogle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import Logo from "../../components/Logo";
import "./LoginRegister.css";

// The "shape" of each form. TypeScript checks we never mistype a field name.
type LoginForm = { email: string; password: string; remember: boolean };
type RegisterForm = { username: string; email: string; password: string; terms: boolean };
type Errors = Partial<Record<string, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The bouncers: each one checks the guest list and returns a note for every problem.
function checkLogin(f: LoginForm): Errors {
  const e: Errors = {};
  if (!EMAIL_RE.test(f.email)) e.email = "Enter a valid email address.";
  if (!f.password) e.password = "Enter your password.";
  return e;
}

function checkRegister(f: RegisterForm): Errors {
  const e: Errors = {};
  if (f.username.trim().length < 3) e.username = "Username needs at least 3 characters.";
  if (!EMAIL_RE.test(f.email)) e.email = "Enter a valid email address.";
  if (f.password.length < 8) e.password = "Password needs at least 8 characters.";
  if (!f.terms) e.terms = "Please accept the terms.";
  return e;
}

export default function LoginRegister() {
  const auth = useAuth();
  const navigate = useNavigate();
  const [action, setAction] = useState("");
  const [login, setLogin] = useState<LoginForm>({ email: "", password: "", remember: true });
  const [register, setRegister] = useState<RegisterForm>({ username: "", email: "", password: "", terms: false });
  const [errors, setErrors] = useState<Errors>({});

  // One handler for every input: it reads the input's name and updates that field.
  const onLoginChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked, value } = e.target;
    setLogin({ ...login, [name]: type === "checkbox" ? checked : value });
  };
  const onRegisterChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked, value } = e.target;
    setRegister({ ...register, [name]: type === "checkbox" ? checked : value });
  };

  const switchTo = (next: string) => (e: MouseEvent) => {
    e.preventDefault(); // stop the link from jumping to "#"
    setErrors({});
    setAction(next);
  };

  const onLoginSubmit = (e: FormEvent) => {
    e.preventDefault(); // stop the browser from reloading the page
    const found = checkLogin(login);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      auth.login(login.email, login.remember);
      navigate("/"); // the door opens: go to the dashboard
    }
  };

  const onRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = checkRegister(register);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      auth.register(register.username, register.email);
      navigate("/");
    }
  };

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
            <form onSubmit={onLoginSubmit} noValidate>
              <h2>Welcome back</h2>
              <p className="sub">Log in to continue listening.</p>
              <div className={`input-box${errors.email ? " has-error" : ""}`}>
                <input type="email" name="email" placeholder="Email" value={login.email} onChange={onLoginChange} />
                <FaEnvelope className="icon" />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>
              <div className={`input-box${errors.password ? " has-error" : ""}`}>
                <input type="password" name="password" placeholder="Password" value={login.password} onChange={onLoginChange} />
                <FaLock className="icon" />
                {errors.password && <span className="error">{errors.password}</span>}
              </div>
              <div className="remember-forgot">
                <label><input type="checkbox" name="remember" checked={login.remember} onChange={onLoginChange} /> Remember me</label>
                <a href="#">Forgot password?</a>
              </div>
              <button type="submit" className="primary">Log in</button>
              <div className="divider">or continue with</div>
              <div className="sso">
                <button type="button"><FaMicrosoft /> Microsoft</button>
                <button type="button"><FaGoogle /> Google</button>
              </div>
              <p className="switch">
                New to Groove? <a href="#" onClick={switchTo(" active")}>Create an account</a>
              </p>
            </form>
          </div>

          <div className="form-box register">
            <form onSubmit={onRegisterSubmit} noValidate>
              <h2>Create your account</h2>
              <p className="sub">Free forever. No credit card needed.</p>
              <div className={`input-box${errors.username ? " has-error" : ""}`}>
                <input type="text" name="username" placeholder="Username" value={register.username} onChange={onRegisterChange} />
                <FaUser className="icon" />
                {errors.username && <span className="error">{errors.username}</span>}
              </div>
              <div className={`input-box${errors.email ? " has-error" : ""}`}>
                <input type="email" name="email" placeholder="Email" value={register.email} onChange={onRegisterChange} />
                <FaEnvelope className="icon" />
                {errors.email && <span className="error">{errors.email}</span>}
              </div>
              <div className={`input-box${errors.password ? " has-error" : ""}`}>
                <input type="password" name="password" placeholder="Password (8+ characters)" value={register.password} onChange={onRegisterChange} />
                <FaLock className="icon" />
                {errors.password && <span className="error">{errors.password}</span>}
              </div>
              <div className="remember-forgot">
                <label className={errors.terms ? "label-error" : ""}>
                  <input type="checkbox" name="terms" checked={register.terms} onChange={onRegisterChange} /> I agree to the terms &amp; conditions
                </label>
              </div>
              <button type="submit" className="primary">Sign up</button>
              <p className="switch">
                Already have an account? <a href="#" onClick={switchTo("")}>Log in</a>
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
