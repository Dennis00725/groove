import { NavLink } from "react-router-dom";
import { MdDashboard, MdSearch, MdLibraryMusic, MdFavorite } from "react-icons/md";
import Logo from "./Logo";
import { playlists } from "../data/mock";
import "./Sidebar.css";

// The menu items. Adding a page later = adding one line here.
const menu = [
  { label: "Dashboard", icon: MdDashboard, to: "/" },
  { label: "Search", icon: MdSearch, to: "/search" },
  { label: "Your Library", icon: MdLibraryMusic, to: "/library" },
  { label: "Liked Songs", icon: MdFavorite, to: "/liked" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <Logo />

      <nav className="menu">
        {menu.map(({ label, icon: Icon, to }) => (
          <NavLink key={to} to={to} end className={({ isActive }) => (isActive ? "on" : "")}>
            <Icon /> {label}
          </NavLink>
        ))}
      </nav>

      <h4 className="side-title">YOUR PLAYLISTS</h4>
      {playlists.map((p) => (
        <div className="playlist" key={p.name}>
          <i style={{ background: p.art }} />
          <span>
            {p.name}
            <small>{p.songs} songs</small>
          </span>
        </div>
      ))}
    </aside>
  );
}
