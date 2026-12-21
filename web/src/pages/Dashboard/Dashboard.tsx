import { useAuth } from "../../auth/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  return (
    <div>
      <h1 style={{ marginTop: 20, fontSize: 34 }}>Good to see you, {user?.name} 👋</h1>
      <p style={{ color: "var(--muted)", marginTop: 8 }}>Stats and songs arrive in the next step.</p>
      <button className="primary" style={{ width: 160 }} onClick={logout}>Log out</button>
    </div>
  );
}
