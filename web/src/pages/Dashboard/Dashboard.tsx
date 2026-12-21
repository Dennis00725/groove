import { useAuth } from "../../auth/AuthContext";
import Logo from "../../components/Logo";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div style={{ padding: 40 }}>
      <Logo />
      <h1 style={{ marginTop: 40, fontSize: 40 }}>Good to see you, {user?.name} 👋</h1>
      <p style={{ color: "var(--muted)", marginTop: 8 }}>Your dashboard is coming in the next lesson.</p>
      <button className="primary" style={{ width: 160 }} onClick={logout}>Log out</button>
    </div>
  );
}
