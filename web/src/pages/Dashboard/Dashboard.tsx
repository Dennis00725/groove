import { MdSearch, MdPlayArrow, MdLogout } from "react-icons/md";
import { useAuth } from "../../auth/AuthContext";
import { stats, recentlyPlayed, minutesPerDay } from "../../data/mock";
import "./Dashboard.css";

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function Dashboard() {
  const { user, logout } = useAuth();
  const maxMinutes = Math.max(...minutesPerDay.map((d) => d.minutes));

  return (
    <>
      <div className="top">
        <label className="search">
          <MdSearch />
          <input placeholder="Search songs, artists or albums" />
        </label>
        <span className="spacer" />
        <button className="avatar" title="Log out" onClick={logout}>
          {user?.name.charAt(0).toUpperCase()}
          <MdLogout className="logout" />
        </button>
      </div>

      <h1>{greeting()}, {user?.name}</h1>
      <p className="hi">Here's your listening this week.</p>

      <div className="stats">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <small>{s.label}</small>
            <b>{s.value}</b>
            <em>{s.change}</em>
          </div>
        ))}
      </div>

      <div className="grid2">
        <section className="box">
          <h3>Recently played</h3>
          <div className="cards">
            {recentlyPlayed.map((t) => (
              <div className="card" key={t.id}>
                <div className="art" style={{ background: t.art }}>
                  <button className="play" aria-label={`Play ${t.title}`}><MdPlayArrow /></button>
                </div>
                <b>{t.title}</b>
                <small>{t.artist}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="box">
          <h3>Minutes listened</h3>
          <div className="chart">
            {minutesPerDay.map((d) => (
              <div key={d.day} title={`${d.minutes} min`}>
                <span style={{ height: (d.minutes / maxMinutes) * 95 }} />
                {d.day}
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
